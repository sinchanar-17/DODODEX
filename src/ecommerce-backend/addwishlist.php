<?php
include "db.php";

$user_id = $_POST['user_id'] ?? '';
$product_id = $_POST['product_id'] ?? '';

if($user_id == '' || $product_id == ''){
    echo json_encode([
        "status"=>"error",
        "message"=>"Missing data"
    ]);
    exit();
}

$sql = "INSERT INTO wishlist(user_id,product_id)
VALUES('$user_id','$product_id')";

if(mysqli_query($conn,$sql)){
    echo json_encode([
        "status"=>"success",
        "message"=>"Added to wishlist"
    ]);
}else{
    echo json_encode([
        "status"=>"error",
        "message"=>"Failed"
    ]);
}
?>