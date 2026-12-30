<?php
include "db.php";

$user_id = $_POST['user_id'];
$product_id = $_POST['product_id'];

$sql = "INSERT INTO cart (user_id, product_id, quantity)
VALUES ('$user_id','$product_id',1)";

if(mysqli_query($conn,$sql)){
    echo json_encode([
        "status"=>"success",
        "message"=>"Added to cart"
    ]);
}else{
    echo json_encode([
        "status"=>"error",
        "message"=>"Failed to add"
    ]);
}
?>