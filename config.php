<?php
mysqli_report(MYSQLI_REPORT_OFF);
$host='localhost'; $dbuser='root'; $dbpass=''; $dbname='medicare';
$conn=new mysqli($host,$dbuser,$dbpass,$dbname);
if($conn->connect_error) die('Database connection failed');
$conn->set_charset('utf8mb4');
