<?php
include "db.php";

$name = $_POST['name'];
$email = $_POST['email'];
$password = $_POST['password'];

$sql = "INSERT INTO users (name,email,password)
VALUES ('$name','$email','$password')";

if(mysqli_query($conn,$sql)){
    echo json_encode([
        "status"=>"success",
        "message"=>"User registered"
    ]);
}else{
    echo json_encode([
        "status"=>"error",
        "message"=>"Registration failed"
    ]);
}
?>