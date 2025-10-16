
import React from 'react';

export default function Login() {
  const handleSubmit = () => {
    const email = document.getElementById('email').value;
    console.log('Submitted Email:', email);
    // Add additional logic like form validation or API calls here
  };

  return (
    <>
      <div className="container">
        <div className="row" id="login">
          <div className="col-lg-5">
            <h5 className="text-center mb-5">REGISTER</h5>

            <label htmlFor="email">EMAIL ADDRESS*</label>
            <input
              type="text"
              className="form-control p-2 mt-2"
              placeholder=""
              id="email"
              required
            />

            <small className="mt-2 d-block">
              A link to set a new password will be sent to your email address.
            </small>

            <small className="mt-1 d-block">
              Your personal data will be used to support your experience
              throughout this website, to manage access to your account, and
              for other purposes described in our privacy policy.
            </small>

            <div className="d-grid mt-2">
              <button
                type="button"
                onClick={handleSubmit}
                className="btn btn-danger"
              >
                REGISTER
              </button>
            </div>

            <p className="mt-4 mx-5 px-4">
              Already a member? <a href="Login.html">LOGIN</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
