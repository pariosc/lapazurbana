<?php
// ============================================================
// API: Reservas
// GET    /api/reservas.php          - Listar reservas
// GET    /api/reservas.php?id=X     - Obtener reserva con detalle
// POST   /api/reservas.php          - Crear nueva reserva
// PUT    /api/reservas.php?id=X     - Actualizar estado
// DELETE /api/reservas.php?id=X     - Cancelar reserva
// ============================================================

require_once __DIR__ . '/../config.php';
setApiHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDBConnection();

try {
    switch ($method) {
        // ============================================================
        // GET - Listar reservas u obtener una por ID
        // ============================================================
        case 'GET':
            if (isset($_GET['id'])) {
                $stmt = $pdo->prepare("
                    SELECT r.*, c.nombre AS cliente, c.telefono, c.email
                    FROM reservas r
                    JOIN clientes c ON c.id = r.id_cliente
                    WHERE r.id = :id
                ");
                $stmt->execute(['id' => intval($_GET['id'])]);
                $reserva = $stmt->fetch();

                if (!$reserva) {
                    http_response_code(404);
                    echo json_encode(['error' => 'Reserva no encontrada']);
                    exit;
                }

                $stmtDetalle = $pdo->prepare("
                    SELECT d.*, p.nombre AS paquete
                    FROM detalle_reserva d
                    JOIN paquetes p ON p.id = d.id_paquete
                    WHERE d.id_reserva = :id
                ");
                $stmtDetalle->execute(['id' => intval($_GET['id'])]);
                $reserva['detalle'] = $stmtDetalle->fetchAll();

                echo json_encode($reserva);
            } else {
                $stmt = $pdo->query("
                    SELECT r.*, c.nombre AS cliente
                    FROM reservas r
                    JOIN clientes c ON c.id = r.id_cliente
                    ORDER BY r.created_at DESC
                ");
                echo json_encode($stmt->fetchAll());
            }
            break;

        // ============================================================
        // POST - Crear nueva reserva
        // ============================================================
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);

            if (!$data || empty($data['cliente']) || empty($data['items'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Datos incompletos. Se requiere cliente e items']);
                exit;
            }

            $pdo->beginTransaction();

            try {
                // Insertar o buscar cliente
                $stmt = $pdo->prepare("
                    INSERT INTO clientes (nombre, telefono, email)
                    VALUES (:nombre, :telefono, :email)
                    RETURNING id
                ");
                $stmt->execute([
                    'nombre'   => $data['cliente']['nombre'],
                    'telefono' => $data['cliente']['telefono'],
                    'email'    => $data['cliente']['email'],
                ]);
                $idCliente = $stmt->fetchColumn();

                // Insertar reserva
                $mensaje = $data['mensaje'] ?? '';
                $stmt = $pdo->prepare("
                    INSERT INTO reservas (id_cliente, total, estado, fecha_reserva, mensaje)
                    VALUES (:id_cliente, 0, 'pendiente', CURRENT_DATE, :mensaje)
                    RETURNING id
                ");
                $stmt->execute([
                    'id_cliente' => $idCliente,
                    'mensaje'    => $mensaje,
                ]);
                $idReserva = $stmt->fetchColumn();

                // Insertar detalle
                $total = 0;
                $stmtDetalle = $pdo->prepare("
                    INSERT INTO detalle_reserva (id_reserva, id_paquete, cantidad, subtotal)
                    VALUES (:id_reserva, :id_paquete, :cantidad, :subtotal)
                ");

                foreach ($data['items'] as $item) {
                    $subtotal = floatval($item['precio']) * intval($item['cantidad']);
                    $total += $subtotal;

                    $stmtDetalle->execute([
                        'id_reserva' => $idReserva,
                        'id_paquete' => intval($item['id_paquete']),
                        'cantidad'   => intval($item['cantidad']),
                        'subtotal'   => $subtotal,
                    ]);
                }

                // Actualizar total
                $pdo->prepare("UPDATE reservas SET total = :total WHERE id = :id")
                    ->execute(['total' => $total, 'id' => $idReserva]);

                $pdo->commit();

                http_response_code(201);
                echo json_encode([
                    'success'  => true,
                    'id'       => $idReserva,
                    'total'    => $total,
                    'mensaje'  => 'Reserva creada con éxito',
                ]);
            } catch (Exception $e) {
                $pdo->rollBack();
                throw $e;
            }
            break;

        // ============================================================
        // PUT - Actualizar estado de reserva
        // ============================================================
        case 'PUT':
            if (!isset($_GET['id'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Se requiere el ID de la reserva']);
                exit;
            }

            $data = json_decode(file_get_contents('php://input'), true);
            $estado = $data['estado'] ?? null;

            if (!in_array($estado, ['pendiente', 'confirmada', 'cancelada'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Estado no válido']);
                exit;
            }

            $stmt = $pdo->prepare("UPDATE reservas SET estado = :estado WHERE id = :id");
            $stmt->execute(['estado' => $estado, 'id' => intval($_GET['id'])]);

            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode(['error' => 'Reserva no encontrada']);
                exit;
            }

            echo json_encode(['success' => true, 'mensaje' => 'Estado actualizado']);
            break;

        // ============================================================
        // DELETE - Cancelar reserva (cambia estado a cancelada)
        // ============================================================
        case 'DELETE':
            if (!isset($_GET['id'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Se requiere el ID de la reserva']);
                exit;
            }

            $stmt = $pdo->prepare("UPDATE reservas SET estado = 'cancelada' WHERE id = :id");
            $stmt->execute(['id' => intval($_GET['id'])]);

            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode(['error' => 'Reserva no encontrada']);
                exit;
            }

            echo json_encode(['success' => true, 'mensaje' => 'Reserva cancelada']);
            break;

        default:
            http_response_code(405);
            echo json_encode(['error' => 'Método no permitido']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
