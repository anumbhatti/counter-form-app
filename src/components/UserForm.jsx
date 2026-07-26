import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaPaperPlane,
  FaTrash
} from "react-icons/fa";
import { toast } from "react-toastify";

function UserForm() {

  const [loading, setLoading] = useState(false);

  const [submittedData, setSubmittedData] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      toast.error("Please enter a valid email.");
      return;
    }

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      toast.success("Form Submitted Successfully");

      setSubmittedData({
        ...formData,
        time: new Date().toLocaleString()
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

    }, 1500);

  };

  const clearForm = () => {

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });

    toast.info("Form Cleared");

  };

  return (

    <div className="card form-card">

      <h2>User Information</h2>

      <form onSubmit={handleSubmit}>

        <div className="input-group">

          <FaUser className="input-icon" />

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

        </div>

        <div className="input-group">

          <FaEnvelope className="input-icon" />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

        </div>

        <div className="input-group">

          <FaPhone className="input-icon" />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

        </div>

        <div className="input-group">

          <textarea
            name="message"
            rows="5"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
          />

        </div>

        <div className="form-buttons">

          <button
            className="submit-btn"
            type="submit"
            disabled={loading}
          >

            <FaPaperPlane />

            {loading ? " Submitting..." : " Submit"}

          </button>

          <button
            type="button"
            className="clear-btn"
            onClick={clearForm}
          >

            <FaTrash />

            Clear

          </button>

        </div>

      </form>

      {submittedData && (

        <div className="submitted-card">

          <h3>Submitted Information</h3>

          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>

          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>

          <p>
            <strong>Phone:</strong> {submittedData.phone}
          </p>

          <p>
            <strong>Message:</strong> {submittedData.message}
          </p>

          <p>
            <strong>Submitted:</strong> {submittedData.time}
          </p>

        </div>

      )}

    </div>

  );

}

export default UserForm;