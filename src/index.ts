import express from 'express'
import cors from 'cors'
import axios from 'axios'
import morgan from 'morgan'
import type { StatusModel } from './models/status.model';
import { configDotenv } from 'dotenv';

const app = express();
app.use(cors())
app.use(morgan('short'))

const upsteamHeaders = {
    'User-Agent': 'BeoStatus/v1.0',
    'Accept': 'application/json'
}

app.get("/status", async (req, res) => {
    try {
        const status = await axios.request<StatusModel>({
            url: 'https://api.beocraft.net/status/players',
            method: 'get',
            headers: upsteamHeaders
        })

        const statusObj: any = status.data

        if (status.data.online > 0) {
            const players = await axios.request({
                url: 'https://sync.beocraft.net/api/data/uuid',
                method: 'post',
                headers: upsteamHeaders,
                data: status.data.list.map(p => p.id).map(id => id.replaceAll('-', ''))
            })

            statusObj.list = players.data
        }

        res.json(statusObj)
    } catch (e: any) {
        res.status(500).json({ error: e })
    }
})

configDotenv()
const port = Number(process.env.SERVER_PORT) || 3300;
app.listen(port, '0.0.0.0', () => {
    console.log(`Listening on port ${port}`)
})