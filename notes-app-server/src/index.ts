import express from 'express';
import cors from "cors";
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json())
app.use(cors());

app.get("/api/notes" , async (req , res) => {
    const notes = await prisma.note.findMany();
    // .note references the model name in Prisma schema
    // findMany() will fetch all notes from the database
    res.json(notes)
})

app.post("/api/notes", async (req, res) => {
    const { title , content } = req.body ; 
    
    if(!title || !content) {
        res.status(400).json({ error: "Title and content are required" });
    }
    else {
        try{
            const note = await prisma.note.create({
            data : { title  , content}
        })
        res.json(note);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to create note" });
        console.error(error);
        }
    }
})

app.put("/api/notes/:id" , async (req , res) => {
    const {title , content} = req.body ; 
    const id = parseInt(req.params.id) ; 
    if(!title || !content) {
        res.status(400).json({ error: "Title and content are required" });}
    if(!id || isNaN(id)) {
        res.status(400).json({ error: "Invalid note ID" });
    }else {
    try {
        const updatedNote = await prisma.note.update({
            where : { id : id} ,
            data : { title , content }
        })
        res.json(updatedNote)
    } catch (error) {
        res.status(500).send("Failed to update note");
        console.error(error);

}}})

app.delete("/api/notes/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (!id || isNaN(id)) {
        res.status(400).json({ error: "Invalid note ID" });
    } else {
        try {
            await prisma.note.delete({
                where: { id: id }
            });
            res.status(204).send(); // No content
        } catch (error) {
            res.status(500).json({ error: "Failed to delete note" });
            console.error(error);
        }
    }
})

app.listen(5000, () => {
    console.log("Server is running on port 5000");
})