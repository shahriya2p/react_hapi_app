import ContactCard from "./ContactCard";

export default function ContactList({ contacts, onEdit }) {
  return (
    <div>
      {contacts.map((c) => {
        <ContactCard key={c._id} contact={c} onEdit={onEdit} />;
      })}
    </div>
  );
}
