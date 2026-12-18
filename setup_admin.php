<?php
require 'config.php';
$r=$conn->query("SELECT id FROM users WHERE role='admin' LIMIT 1");
if($r->num_rows===0){$name='Admin';$email='admin@medicare.com';$hash=password_hash('admin123',PASSWORD_DEFAULT);$role='admin';$q=$conn->prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)');$q->bind_param('ssss',$name,$email,$hash,$role);$q->execute();echo 'Demo admin created.';}else echo 'An admin account already exists.';
