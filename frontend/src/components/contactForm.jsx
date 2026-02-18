export default function ContactForm({ onSave, editing }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    phone: "",
    about: "",
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) {
      alert("Required fields missing");
      return;
    }
    onSave(form);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      country: "",
      phone: "",
      about: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} >
        <input name="firstName" placeholder="First Name"  vlaue={form.firstName} onChange={handleChange}/>
         <input name="lastName" placeholder="Last Name"  vlaue={form.lastName} onChange={handleChange}/>
          <input name="email" placeholder="Email"  vlaue={form.email} onChange={handleChange}/>
          <input name="country" placeholder="Country" value={form.country} onChange={handleChange} />
             <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
             <textarea name="abouut" placeholder="Phone" value={form.about}  onChange={handleChange} />
             <button type="submit">{editing ? "Update" : "Add"}</button>
    </form>
  )
}
