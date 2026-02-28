import React, { useState, useRef } from "react";
import DynamicList from "./DynamicList";
import Container from 'react-bootstrap/Container';

function FeedbackForm({ onAdd }) {

    const [form, setForm] = useState({
        name: "",
        email: "",
        category: "",
        priority: "",
        description: "",
        steps: [],
        suggestions: []
    });

    const screenshotRef = useRef();
    const notesRef = useRef();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.category.trim() ||
            !form.priority.trim() ||
            !form.description.trim()
        ) {
            alert("Please fill the form first");
            return;
        }

        const newFeedback = {
            ...form,
            screenshot: screenshotRef.current.value,
            notes: notesRef.current.value,
            time: new Date().toLocaleString()
        };

        onAdd(newFeedback);

        alert("Feedback Submitted!");

        setForm({
            name: "",
            email: "",
            category: "",
            priority: "",
            description: "",
            steps: [],
            suggestions: []
        });

        screenshotRef.current.value = "";
        notesRef.current.value = "";
    };

    return (
        <Container className="d-flex justify-content-center align-items-center mt-5">
            <div style={{ width: "100%" }}>
                <form onSubmit={handleSubmit} style={{ border: "1px solid gray", padding: "20px" }}>

                    <input
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <br /><br />

                    <input
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <br /><br />

                    <select name="category" value={form.category} onChange={handleChange}>
                        <option value="">Select Category</option>
                        <option>Bug</option>
                        <option>Suggestion</option>
                        <option>Complaint</option>
                    </select>

                    <br /><br />

                    <select name="priority" value={form.priority} onChange={handleChange}>
                        <option value="">Select Priority</option>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <br /><br />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <br /><br />

                    Screenshot URL (Optional)
                    <input ref={screenshotRef} />

                    <br /><br />

                    Additional Notes
                    <textarea ref={notesRef} />

                    <br /><br />

                    <DynamicList
                        title="Steps"
                        items={form.steps}
                        setItems={(steps) => setForm({ ...form, steps })}
                    />

                    <DynamicList
                        title="Suggestions"
                        items={form.suggestions}
                        setItems={(suggestions) => setForm({ ...form, suggestions })}
                    />

                    <br />

                    <button type="submit" style={{ borderRadius: "20px" }}>Submit Feedback</button>

                </form>
            </div>
        </Container>
    );
}

export default FeedbackForm;