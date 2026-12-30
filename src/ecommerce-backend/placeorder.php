<?php
include "db.php";

$user_id = $_POST['user_id'] ?? '';
$name = $_POST['customer_name'] ?? '';
$phone = $_POST['phone'] ?? '';
$address = $_POST['address'] ?? '';
$payment = $_POST['payment_method'] ?? '';
$total = $_POST['total'] ?? '';

if (
    $user_id == '' ||
    $name == '' ||
    $phone == '' ||
    $address == '' ||
    $payment == ''
) {
    echo json_encode([
        "status" => "error",
        "message" => "Missing fields"
    ]);
    exit();
}

/* Insert Order */
$sql = "INSERT INTO orders
(user_id, customer_name, phone, address, payment_method, total)
VALUES
('$user_id','$name','$phone','$address','$payment','$total')";

if (mysqli_query($conn, $sql)) {

    $order_id = mysqli_insert_id($conn);

    /* Get cart items */
    $cartQuery = "SELECT cart.quantity, products.name, products.price
                  FROM cart
                  JOIN products ON cart.product_id = products.id
                  WHERE cart.user_id = '$user_id'";

    $cartResult = mysqli_query($conn, $cartQuery);

    while ($row = mysqli_fetch_assoc($cartResult)) {

        $pname = $row['name'];
        $price = $row['price'];
        $qty = $row['quantity'];

        mysqli_query($conn,
            "INSERT INTO order_items
            (order_id, product_name, price, quantity)
            VALUES
            ('$order_id','$pname','$price','$qty')"
        );
    }

    /* Clear cart */
    mysqli_query($conn,
        "DELETE FROM cart WHERE user_id = '$user_id'"
    );

    echo json_encode([
        "status" => "success",
        "message" => "Order placed successfully"
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Order failed"
    ]);
}
?>