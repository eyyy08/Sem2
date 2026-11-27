import { useState } from 'react';

const ContactForm = () => {
  // 表单的值
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // 错误信息
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [messageError, setMessageError] = useState('');

  // 成功信息
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    let hasError = false;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // regular expression

    // 清掉旧的错误
    setNameError('');
    setEmailError('');
    setMessageError('');

    if (!name) {
      setNameError('Name is required');
      hasError = true;
    }

    if (!email) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email');
      hasError = true;
    }

    if (!message) {
      setMessageError('Message is required');
      hasError = true;
    }

    if (hasError) {
      setSubmitted(false);
      return; // 有错误就停在这里
    }

    console.log({ name, email, message });
    setSubmitted(true);

    // 清空表单
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit}> {/* Usually we do it like this, without brackets */}
        {/* onSubmit={e => handleSubmit(e)} */}
      {submitted && (
        <div className="alert alert-success">Thank you! Your message has been sent.</div>
      )}

      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name</label>
        <input
          type="text"
          className="form-control"
          id="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameError('');
          }}
        />
        {nameError && <div className="text-danger">{nameError}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          id="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError('');
          }}
        />
        {emailError && <div className="text-danger">{emailError}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="message" className="form-label">Message</label>
        <textarea
          className="form-control"
          id="message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setMessageError('');
          }}
        ></textarea>
        {messageError && <div className="text-danger">{messageError}</div>}
      </div>

      <button type="submit" className="btn btn-primary">Submit</button>
    </form>
  );
};

export default ContactForm;