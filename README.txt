MEDICARE - PHP + MySQLi (NO API)

The original MediCare interface, styles, languages and role permissions are kept. Backend actions use ordinary PHP POST forms and MySQLi. There is no api.php, JSON endpoint, AJAX, fetch, or external API.

INSTALL WITH XAMPP
1. Copy this folder to C:\xampp\htdocs\MediCare
2. Start Apache and MySQL.
3. Open phpMyAdmin and import database.sql.
4. If needed, edit database connection values at the top of index.php.
5. Visit http://localhost/MediCare/setup_admin.php once.
6. Delete setup_admin.php after creating the demo admin.
7. Visit http://localhost/MediCare/

DEMO ADMIN: admin@medicare.com / admin123

Roles:
- Doctor: registers on the site (Create one). Then adds patients (name, email, password), adds, edits and deletes medicines for each patient (name, photo, time), resets a patient's password and can delete a patient. Sees only his own patients and how many doses were due and taken in the last 7 days (a dose counts only after its time has passed).
- Patient: has no registration and cannot choose a doctor or add medicines. The doctor creates the account and gives the patient the email and password. The patient logs in, sees the medicines, gets the call-style reminder and taps Taken.
- Admin: created with setup_admin.php. Activates or disables accounts, resets the password of a doctor or a patient, and exports a CSV.

Security:
- 5 wrong passwords for the same email lock that email for 5 minutes (change MAX_ATTEMPTS and LOCK_MINUTES at the top of index.php). A successful login or a password reset clears the counter. The table login_attempts is created automatically; it is also in database.sql.
- Every form has a CSRF token. The session id is renewed at login and the cookie is HttpOnly + SameSite=Lax.
- A doctor can only touch his own patients. Patients cannot change anything except confirming a dose.

Reminder call screen appears while the site is open. It is not a background notification or a real phone call. This is a university prototype; do not use real patient data.
