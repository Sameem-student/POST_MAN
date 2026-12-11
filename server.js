
const mysql = require('mysql2');
const express = require('express');

const app = express();

app.use(express.json());

// MYSQL CONNECTION

const con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "root",
    port: 3306,
    allowPublicKeyRetrieval: true
});

con.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("Database Connected Successfully");
    }
});
        // CREATE DATABASE
        con.query("CREATE DATABASE IF NOT EXISTS college", (err) => {
            if (err) {
                console.log(err);
            } else {
                console.log("Database Created Successfully");

                // USE DATABASE
                con.query("USE college", (err) => {
                    if (err) {
                        console.log(err);
                    } else {
                        console.log("College Database Selected");

                        // CREATE TABLE
                        con.query(`
                            CREATE TABLE IF NOT EXISTS students (
                                id INT AUTO_INCREMENT PRIMARY KEY,
                                name VARCHAR(100),
                                age INT
                            )
                        `, (err) => {
                            if (err) {
                                console.log(err);
                            } else {
                                console.log("Students Table Created");
                            }
                        });
                    }
                });
            }
        });
;

// CREATE - POST
// CREATE - POST
app.post('/students', (req, res) => {

    con.query(
        "INSERT INTO students (name, age) VALUES ('Sameem', 21)",
        (err, result) => {
            if (err) {
                res.send(err);
            } else {
                res.send("Student Added Successfully");
            }
        }
    );

});

// READ - GET
app.get('/students', (req, res) => {
    con.query("SELECT * FROM students", (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.json(result);
        }
    });
});

// UPDATE - PUT
app.put('/students/:id', (req, res) => {
    const { name, age } = req.body;

    con.query(
        "UPDATE students SET name = ?, age = ? WHERE id = ?",
        [name, age, req.params.id],
        (err, result) => {
            if (err) {
                res.send(err);
            } else if (result.affectedRows === 0) {
                res.send("Student Not Found");
            } else {
                res.send("Student Updated Successfully");
            }
        }
    );
});

// DELETE - DELETE
app.delete('/students/:id', (req, res) => {
    con.query(
        "DELETE FROM students WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                res.send(err);
            } else if (result.affectedRows === 0) {
                res.send("Student Not Found");
            } else {
                res.send("Student Deleted Successfully");
            }
        }
    );
});

// SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
