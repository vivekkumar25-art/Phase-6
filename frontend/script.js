
const API_URL = "http://localhost:3000/api/feedback";

// =================================
// SUBMIT FEEDBACK (POST API)
// =================================

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const rating = Number(document.getElementById("rating").value);
        const comments = document.getElementById("comment").value.trim();

        const message = document.getElementById("message");
        const submitBtn = feedbackForm.querySelector("button");

        try {

            submitBtn.disabled = true;
            submitBtn.textContent = "Submitting...";

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    rating,
                    comments
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            message.textContent = "✓ " + data.message;
            message.style.color = "#15803d";

            feedbackForm.reset();

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "#dc2626";

        } finally {

            submitBtn.disabled = false;
            submitBtn.textContent = "Submit Feedback →";

        }

    });

}


// =================================
// GET ALL FEEDBACK (GET API)
// =================================

const feedbackList = document.getElementById("feedbackList");

async function getFeedback() {

    if (!feedbackList) return;

    try {

        feedbackList.textContent = "Loading feedback...";

        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to fetch feedback");
        }

        feedbackList.innerHTML = "";

        const feedbacks = data.feedbacks || [];

        // Update total feedback

        const totalFeedback = document.getElementById("totalFeedback");

        if (totalFeedback) {
            totalFeedback.textContent = feedbacks.length;
        }

        // Calculate average rating

        const averageRating = document.getElementById("averageRating");

        if (averageRating) {

            const totalRating = feedbacks.reduce(
                (sum, feedback) => sum + Number(feedback.rating),
                0
            );

            const average = feedbacks.length
                ? (totalRating / feedbacks.length).toFixed(1)
                : "0.0";

            averageRating.textContent = average + " / 5";

        }

        // Check empty feedback

        if (feedbacks.length === 0) {

            feedbackList.textContent = "No feedback available yet.";
            return;

        }

        // Display feedback cards

        feedbacks.forEach((feedback) => {

            const card = document.createElement("div");
            card.className = "feedback-card";

            const name = document.createElement("h3");
            name.textContent = "👤 " + feedback.name;

            const rating = document.createElement("p");
            rating.className = "rating";

            const stars = "★".repeat(
                Math.max(0, Math.min(5, Number(feedback.rating)))
            );

            rating.textContent = stars + " " + feedback.rating + "/5";

            const comments = document.createElement("p");
            comments.className = "comments";
            comments.textContent = feedback.comments;

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "delete-btn";
            deleteBtn.textContent = "Delete Feedback";

            // DELETE API

            deleteBtn.addEventListener("click", async () => {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this feedback?"
                );

                if (!confirmDelete) return;

                try {

                    deleteBtn.disabled = true;
                    deleteBtn.textContent = "Deleting...";

                    const deleteResponse = await fetch(
                        `${API_URL}/${feedback._id}`,
                        {
                            method: "DELETE"
                        }
                    );

                    const result = await deleteResponse.json();

                    if (!deleteResponse.ok) {
                        throw new Error(
                            result.message || "Unable to delete feedback"
                        );
                    }

                    alert(result.message);

                    // Refresh feedback list

                    getFeedback();

                } catch (error) {

                    alert(error.message);

                    deleteBtn.disabled = false;
                    deleteBtn.textContent = "Delete Feedback";

                }

            });

            card.append(name, rating, comments, deleteBtn);

            feedbackList.appendChild(card);

        });

    } catch (error) {

        feedbackList.textContent = error.message;
        console.error(error);

    }

}

// Load feedback when feedback page opens

getFeedback();
