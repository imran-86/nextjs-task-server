import express from 'express'
import dotenv from 'dotenv'
import { MongoClient } from 'mongodb'  

dotenv.config()
const app = express()
const port = process.env.PORT || 4000

app.use(express.json()) 



const client = new MongoClient(process.env.DATABASE_URL)

async function run(){
   try {
    await client.connect();
    console.log(" Database Connected");
     const db = client.db('nextjs-task');
     const papersCollection = db.collection('papers');

     app.get('/featured-papers',async(req,res)=>{
       
        const result = await papersCollection.find().sort({ publishedDate: -1 }).limit(6).toArray(); 

        res.send(result);
        
     })
   
    
   } catch(err) {
    console.log(" Database connection error:", err.message);
   }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});