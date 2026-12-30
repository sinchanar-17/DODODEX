<?php
include "db.php";

$user_id = $_GET['user_id'] ?? '';

if($user_id == ''){
    echo json_encode([]);
    exit();
}

$sql = "SELECT * FROM orders
        WHERE user_id='$user_id'
        ORDER BY id DESC";

$result = mysqli_query($conn,$sql);

$orders = [];

while($row = mysqli_fetch_assoc($result)){

    $order_id = $row['id'];

    $itemsResult = mysqli_query($conn,
        "SELECT * FROM order_items
         WHERE order_id='$order_id'"
    );

    $items = [];

    while($item = mysqli_fetch_assoc($itemsResult)){
        $items[] = $item;
    }

    $row['items'] = $items;

    $orders[] = $row;
}

echo json_encode($orders);
?>






















