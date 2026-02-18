import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import ContactForm from './components/contactForm';
import ContactList from './components/ContactList';

function App() {
const [contacts, setContacts] = useState([]);
const [ editing, setEditing] = usestate(null);
const loadContacts = async () => {
  const res = await api.get('/contacts');
  setContacts(res.data);
}
useEffect(() => {
  loadContacts();
}, []);

const handleSave = async (data) => {
  if(editing){
    await api.put(`/contacts/${editing._id}`, data);
    setEditing(null);
  }
  else{
    await api.post('/contacts', data);
  }
  loadContacts();
}
  return (
    <div>
      <h1>Contact Manager</h1>
      <ContactForm onSave={handleSave} editing={editing} />
      <ContactList contacts={contacts} onEdit={setEditing} />
    </div>
     
  )
}

export default App
