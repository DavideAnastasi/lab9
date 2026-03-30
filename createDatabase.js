const sqlite3 = require("sqlite3")
const db = new sqlite3.Database(__dirname + "/db.db")

db.serialize(() => {
    db.run(
        `CREATE TABLE utenti(
            id INT PRIMARY KEY,
            email VARCHAR(25),
            password VARCHAR(25)
        )`)
    db.run(
        `INSERT INTO utenti
        VALUES
        (1,"aaa","bbb"),
        (2,"ccc","ddd"),
        (3,"eee","fff")`
    )
})