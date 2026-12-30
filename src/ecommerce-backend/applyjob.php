<?php
include "db.php";

$name = $_POST['full_name'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$position = $_POST['position'] ?? '';
$experience = $_POST['experience'] ?? '';
$resume = $_POST['resume_link'] ?? '';

if(
  $name == '' ||
  $email == '' ||
  $phone == '' ||
  $position == ''
){
    echo json_encode([
      "status"=>"error",
      "message"=>"Please fill required fields"
    ]);
    exit();
}

$sql = "INSERT INTO job_applications
(full_name,email,phone,position,experience,resume_link)
VALUES
('$name','$email','$phone','$position','$experience','$resume')";

if(mysqli_query($conn,$sql)){
    echo json_encode([
      "status"=>"success",
      "message"=>"Application submitted successfully"
    ]);
}else{
    echo json_encode([
      "status"=>"error",
      "message"=>"Submission failed"
    ]);
}
?>