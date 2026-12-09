"use client";

import { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import BreadCrumb from "@/components/common/BreadCrumb";
import FooterThree from "@/layouts/footers/FooterThree";
import HeaderThree from "@/layouts/headers/HeaderThree";
import { sendLead } from "@/utils/leadSender";
import styles from "./Leaddesk.module.css";

const initialForm = {
  seller_name: "",
  seller_phone: "",
  seller_email: "",
  lead_name: "",
  lead_phone: "",
  lead_email: "",
  lead_destination: "",
  lead_address: "",
  travel_date: "",
  travelers: "",
  lead_budget: "",
  trip_requirements: "",
};

const Leaddesk = () => {
  const [form, setForm] = useState(initialForm);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent) {
      toast.error("Please confirm that you have permission to share these lead details.");
      return;
    }

    setSubmitting(true);
    try {
      await sendLead({
        form_type: "Sell a Lead",
        ...form,
      });
      toast.success("Lead submitted successfully. Our team will review and contact you.");
      setForm(initialForm);
      setConsent(false);
    } catch (error) {
      console.error("Sell lead form error:", error);
      toast.error("Could not submit the lead. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <HeaderThree />
      <main>
        <BreadCrumb title="Grow Your Travel Business With Verified Leads" sub_title="Connecting Travel Agents With Genuine Travel Enquiries." />
        <section className={styles.section}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-11">
                <div className={styles.intro}>
                  <span className={styles.eyebrow}>Partner Lead Program</span>
                  <h2>Submit a qualified travel lead</h2>
                  <p>
                    Share genuine customer requirements and receive a response from our sales team
                    after verification.
                  </p>
                </div>
                <div className={styles.processRow}>
                  <div className={styles.processCard}>
                    <span>01</span>
                    <div>
                      <strong>Add lead details</strong>
                      <small>Share complete travel requirements</small>
                    </div>
                  </div>
                  <div className={styles.processCard}>
                    <span>02</span>
                    <div>
                      <strong>Team verification</strong>
                      <small>Our sales team verifies the enquiry</small>
                    </div>
                  </div>
                  <div className={styles.processCard}>
                    <span>03</span>
                    <div>
                      <strong>Sales follow-up</strong>
                      <small>Customer is connected with the right expert</small>
                    </div>
                  </div>
                </div>

                <form className={styles.formCard} onSubmit={handleSubmit}>
                  <div className={styles.formSection}>
                    <h3>1. Your details</h3>
                    <div className="row">
                      <div className="col-md-4">
                        <label className={styles.label}>Your name *</label>
                        <input className={styles.input} name="seller_name" value={form.seller_name} onChange={handleChange} required />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Your phone *</label>
                        <input className={styles.input} name="seller_phone" type="tel" value={form.seller_phone} onChange={handleChange} required />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Your email *</label>
                        <input className={styles.input} name="seller_email" type="email" value={form.seller_email} onChange={handleChange} required />
                      </div>
                    </div>
                  </div>

                  <div className={styles.formSection}>
                    <h3>2. Customer / lead details</h3>
                    <div className="row">
                      <div className="col-md-4">
                        <label className={styles.label}>Customer name *</label>
                        <input className={styles.input} name="lead_name" value={form.lead_name} onChange={handleChange} required />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Customer phone *</label>
                        <input className={styles.input} name="lead_phone" type="tel" value={form.lead_phone} onChange={handleChange} required />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Customer email</label>
                        <input className={styles.input} name="lead_email" type="email" value={form.lead_email} onChange={handleChange} />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Destination *</label>
                        <select className={styles.input} name="lead_destination" value={form.lead_destination} onChange={handleChange} required>
                          <option value="">Select destination</option>
                          <option>Himachal</option>
                          <option>Spiti</option>
                          <option>Leh</option>
                          <option>Kashmir</option>
                          <option>Uttarakhand</option>
                          <option>Rajasthan</option>
                          <option>Kerala</option>
                          <option>Goa</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Destination address / pickup area *</label>
                        <input className={styles.input} name="lead_address" value={form.lead_address} onChange={handleChange} placeholder="Hotel, village, city or pickup location" required />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Expected travel date</label>
                        <input className={styles.input} name="travel_date" type="date" value={form.travel_date} onChange={handleChange} />
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Number of travelers *</label>
                        <select className={styles.input} name="travelers" value={form.travelers} onChange={handleChange} required>
                          <option value="">Select travelers</option>
                          <option>1 Person</option>
                          <option>2 Persons</option>
                          <option>3-5 Persons</option>
                          <option>6-9 Persons</option>
                          <option>10+ Persons</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <label className={styles.label}>Approx. budget (INR)</label>
                        <input className={styles.input} name="lead_budget" value={form.lead_budget} onChange={handleChange} placeholder="Example: 50,000" />
                      </div>
                      <div className="col-md-8">
                        <label className={styles.label}>Trip requirements / notes *</label>
                        <textarea className={styles.textarea} name="trip_requirements" value={form.trip_requirements} onChange={handleChange} placeholder="Hotels, cab, package type, pickup location, and other requirements" required />
                      </div>
                    </div>
                  </div>

                  <label className={styles.consent}>
                    <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
                    <span>I confirm that I have permission to share this person&apos;s contact and travel details.</span>
                  </label>

                  <button className={styles.submitButton} type="submit" disabled={submitting}>
                    {submitting ? "Submitting..." : "Submit Lead"}
                    {!submitting && <i className="fa-solid fa-arrow-right" />}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterThree />
    </>
  );
};

export default Leaddesk;
