export default function ContactCard({ contact, onEdit }) {
  return (
    <div>
      <h3>{contact.firstName}</h3>
      <p>{contact.email}</p>
      <p>{contact.phone}</p>
      <button onClick={() => onEdit(contact)}>Edit</button>
    </div>
  );
}
