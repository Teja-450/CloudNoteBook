const express = require("express");
const { body, validationResult } = require("express-validator");
const router = express.Router(); 
const Notes = require("../models/Notes");
const getUser = require("../middleware/getUser");


//ROUTE 1 : end point for the creating the notes of a user using the auth token : login required
router.post("/createNotes" , getUser , [
  body("title", "entera a valid title").isLength({ min: 3 }),
  body("description", "Description should be long enough").isLength({min : 3})], async (req,res) => {
  try {
    const {title,description,tag} = req.body;
    const error = validationResult(req);
    if (!error.isEmpty()) {
    //if errors occur these would be shown on the front -end with return status 400;
    return res.status(400).json({ errors: error.array() });
    }
 
    
    const note = new Notes({title,description,tag,user : req.user.id})
    const savedNotes = await note.save();
    res.json(savedNotes);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("an error has occured!");
  }


})


//ROUTE 2 : GET USER notes using the auth token : login required
router.get("/fetchAllNotes", getUser,async (req, res) => {

  try {
    //Finding the users notes based on their {auth-token} -->via req body
    const notes = await Notes.find({user : req.user.id});
    
    //to do ---> no other users are allowed to see others notes
    //ie only a user with his creds can only acccess his/her notes not others or by others!!!! 
    //implementation : get their id via req.params.id and verify it with the one in db then only show them their notes !!!

    res.json({notes}) //sending the response of all the notes of the user
    
  } catch (error) {
    console.error(error.message);
    res.status(500).send("an error has occured!");
  }
});



//ROUTE 3 : update  existing  notes using  : put "/api/notes/updateNotes" : login required
router.put("/updateNotes/:id", getUser,async (req, res) => {

  try {
    const {title,description,tag} = req.body;
    //creating a new notes list for new updates
    const newNotes = {}
    if(title){newNotes.title = title};
    if(description){newNotes.description = description}
    if(tag){newNotes.tag = tag}

    //find the note to be updated
    let note = await Notes.findById(req.params.id);

    //User not exists then error
    if(!note){ return res.status(404).send("NOT FOUND")}

    //if a user is trying to change other users notes not alowed
    if( note.user.toString() !== req.user.id ){ return res.status(401).send("not possible !")}

    //Updating the notes using their id(via parameter) and the auth-token(via request body)
    note = await Notes.findByIdAndUpdate(req.params.id , {$set : newNotes} , {new : true})
    res.json({newNotes})
    
  } catch (error) {
    console.error(error.message);
    res.status(500).send("INTERNAL SERVER ERROR !");
  }
});


module.exports = router;
