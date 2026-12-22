const API_URL = "http://localhost:3000/api/feedback";

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        try {

            const name = document.getElementById("name").value;
            const rating = Number(document.getElementById("rating").value);
            const comments = document.getElementById("comment").value;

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
                throw new Error(data.message);
            }

            document.getElementById("message").innerText = data.message;

            feedbackForm.reset();

        } catch (error) {

            document.getElementById("message").innerText = error.message;

        }

    });

}


const feedbackList = document.getElementById("feedbackList");

if (feedbackList) {

    const getFeedback = async () => {

        try {

            const response = await fetch(API_URL);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            feedbackList.innerHTML = "";

            if (data.feedbacks.length === 0) {
                feedbackList.innerText = "No feedback available";
                return;
            }

            data.feedbacks.forEach((feedback) => {

                const card = document.createElement("div");
                card.className = "feedback-card";

                const name = document.createElement("h3");
                name.textContent = feedback.name;

                const rating = document.createElement("p");
                rating.textContent = "Rating: " + feedback.rating + "/5";

                const comments = document.createElement("p");
                comments.textContent = feedback.comments;

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";

                deleteBtn.addEventListener("click", async () => {

                    const confirmDelete = confirm(
                        "Are you sure you want to delete this feedback?"
                    );

                    if (!confirmDelete) return;

                    try {

                        const deleteResponse = await fetch(
                            `${API_URL}/${feedback._id}`,
                            {
                                method: "DELETE"
                            }
                        );

                        const result = await deleteResponse.json();

                        if (!deleteResponse.ok) {
                            throw new Error(result.message);
                        }

                        alert(result.message);

                        getFeedback();

                    } catch (error) {

                        alert(error.message);

                    }

                });

                card.append(name, rating, comments, deleteBtn);

                feedbackList.appendChild(card);

            });

        } catch (error) {

            feedbackList.innerText = error.message;

        }

    };

    getFeedback();

}
