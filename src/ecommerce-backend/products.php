<?php
include "db.php";

$sql = "SELECT * FROM products";
$result = mysqli_query($conn, $sql);

if(!$result){
    echo json_encode([
        "status"=>"error",
        "message"=>"Query failed"
    ]);
    exit();
}

$data = [];

while($row = mysqli_fetch_assoc($result)){
    $data[] = $row;
}

echo json_encode($data);
?>