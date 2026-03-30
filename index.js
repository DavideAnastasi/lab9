const express = require("express")
const app = express()

const sqlite3 = require("sqlite3")
const db = new sqlite3.Database(__dirname + "/db.db")

const port = 8080

app.use(express.static(__dirname))

app.listen(port, () => {
    console.log("il server è in ascolto sulla porta",port)
})

app.get("/all",(req,res) => {
    const sql = `select * from utenti`
    const params = []
    db.all(sql,params,(err, rows) => {
        if (err) {
            console.log("errore",err.message)
        }
        res.json({
            "message": "OK",
            "rows": rows || []
        })
    })
})

app.get("/one/:id",(req,res) => {
    const sql = `select * from utenti where id = ?`
    const params = [req.params.id]
    db.get(sql,params,(err,row) => {
        if (err) {
            console.log("errore",err.message)
        }
        res.json({
            "message": "OK",
            "row": row || {}
        })
    })
})

app