<?php
include "db.php";

$name = $_POST['name'];
$price = $_POST['price'];
$image = $_POST['image'];
$description = $_POST['description'];

$sql = "INSERT INTO products (name,price,image,description)
VALUES ('$name','$price','$image','$description')";

if(mysqli_query($conn,$sql)){
    echo json_encode([
        "status"=>"success",
        "message"=>"Product added successfully"
    ]);
}else{
    echo json_encode([
        "status"=>"error",
        "message"=>"Failed to add product"
    ]);
}
?>