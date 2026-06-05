<?php
// ============================================================
// API: Paquetes turísticos
// GET /api/paquetes.php       - Listar todos los paquetes
// GET /api/paquetes.php?id=X  - Obtener un paquete por ID
// ============================================================

require_once __DIR__ . '/../config.php';
setApiHeaders();

try {
    $pdo = getDBConnection();

    if (isset($_GET['id'])) {
        $stmt = $pdo->prepare("
            SELECT p.*, c.nombre AS categoria
            FROM paquetes p
            JOIN categorias c ON c.id = p.id_categoria
            WHERE p.id = :id
        ");
        $stmt->execute(['id' => intval($_GET['id'])]);
        $paquete = $stmt->fetch();

        if (!$paquete) {
            http_response_code(404);
            echo json_encode(['error' => 'Paquete no encontrado']);
            exit;
        }

        echo json_encode($paquete);
    } else {
        $stmt = $pdo->query("
            SELECT p.*, c.nombre AS categoria
            FROM paquetes p
            JOIN categorias c ON c.id = p.id_categoria
            ORDER BY p.id
        ");
        echo json_encode($stmt->fetchAll());
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
