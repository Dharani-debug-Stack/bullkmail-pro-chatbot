const express = require('express');
const cors = require("cors")
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');


const app = express();
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb+srv://dharaniwebdev_db_user:V9BGKQAGp3hvPnYJ@cluster0.zwyftwm.mongodb.net/maildetails?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => {
        console.log("database connected")
    }).catch((er) => console.log(er))


const passkey = mongoose.model('passkey', {
    user: String,
    pass: String
}, "passkey")

const MailHistory = mongoose.model("mailhistory", {
    subject: String,
    message: String,
    emailList: [String],
    status: String,
    timestamp: { type: Date, default: Date.now }
}, "mailhistory");


app.post('/sendMail', (req, res) => {
    var msg = req.body.msg
    var sub = req.body.subject
    
    var emailList = req.body.emailList
    

    passkey.find().then(function (retdata) {
        const user = retdata[0].user
        const pass = retdata[0].pass

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: user,
                pass: pass
            }
        })

 new Promise(async function (resolve, reject) {
        try {
            for (let i = 0; i < emailList.length; i++) {
                await transporter.sendMail({
                    from: 'arungulavandharani@gmail.com',
                    to: emailList[i],
                    subject: sub,
                    text: msg
                })
                console.log("email are send to :" + emailList[i])
            }
          const history = new MailHistory({
                    subject: sub,
                    message: msg,
                    emailList,
                    status: "sent"
                })
                await history.save()

                resolve(true)
            }
            catch (error) {
                console.log("Error occurred: " + error)

                // Save failed history
                const history = new MailHistory({
                    subject: sub,
                    message: msg,
                    emailList,
                    status: "failed"
                })
                await history.save()

                reject(error)
            }
    }).then(function () {
        res.send(true)
    })
        .catch(function () {
            res.send(false)
        })

})
    })

   
app.get("/history", async (req, res) => {
    try {
        const history = await MailHistory.find().sort({ timestamp: -1 })
        res.json(history)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server is running on port 3000')
})