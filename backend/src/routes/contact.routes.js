import ContactModel from "../models/Contact.model.js";
import { createContactSchema, updateContactSchema } from "../validators/contact.validator.js";
import express from 'express';

const router = express.Router();

router.post("/", async (req, res) => {
  const { error, value } = createContactSchema.validate(req.body);
  if (error)
    return res.status(400).json({ message: error.details[0].messasge });

  const exists = await ContactModel.findOne({email : value.email});
  if(exists) return res.status(409).json({ message: "Email already exists"})

    const contact = await ContactModel.create(value);
    res.status(201).json(contact);
});


router.get('/', async (req, res) => {
    const contacts = await ContactModel.find().sort({ createdAt : -1});
    res.json(contacts);
})

router.put("/:id", async (req, res) => {
    const { error, value } = updateContactSchema.validate(req.body);
    if(error ){
        return res.status(400).json({message: error.details[0].message});
    }

    const updated = await ContactModel.findByIdAndUpdate(req.params.id, value, {new : true});
    res.json(updated);
})

router.delete("/:id", async (req, res) =>{
    await ContactModel.findByIdAndDelete(req.params.id);
    res.json({success: true})
})

export default router;