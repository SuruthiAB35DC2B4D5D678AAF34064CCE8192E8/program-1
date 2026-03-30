function showMessage() {
    alert("🎉 Application form will open soon!");
}
function showCourse(course) {
    const details = document.getElementById("courseDetails");

    if (course === "cs") {
        details.innerHTML = `
            <h3>💻 Computer Science</h3>
            <p>Learn programming, software development, AI, and cybersecurity.</p>
            <p><strong>Duration:</strong> 4 Years</p>
            <p><strong>Career:</strong> Software Developer, IT Engineer</p>
        `;
    }

    else if (course === "mech") {
        details.innerHTML = `
            <h3>⚙️ Mechanical Engineering</h3>
            <p>Study machines, thermodynamics, and manufacturing systems.</p>
            <p><strong>Duration:</strong> 4 Years</p>
            <p><strong>Career:</strong> Mechanical Engineer, Designer</p>
        `;
    }

    else if (course === "civil") {
        details.innerHTML = `
            <h3>🏗️ Civil Engineering</h3>
            <p>Focus on construction, structures, and infrastructure.</p>
            <p><strong>Duration:</strong> 4 Years</p>
            <p><strong>Career:</strong> Civil Engineer, Site Manager</p>
        `;
    }

    else if (course === "bba") {
        details.innerHTML = `
            <h3>📊 Business Administration</h3>
            <p>Learn management, marketing, and finance skills.</p>
            <p><strong>Duration:</strong> 3 Years</p>
            <p><strong>Career:</strong> Manager, Entrepreneur</p>
        `;
    }

    else if (course === "bio") {
        details.innerHTML = `
            <h3>🧬 Biotechnology</h3>
            <p>Explore genetics, microbiology, and research.</p>
            <p><strong>Duration:</strong> 3-4 Years</p>
            <p><strong>Career:</strong> Research Scientist, Lab Analyst</p>
        `;
    }

    else if (course === "ds") {
        details.innerHTML = `
            <h3>📈 Data Science</h3>
            <p>Analyze data, machine learning, and big data tools.</p>
            <p><strong>Duration:</strong> 3-4 Years</p>
            <p><strong>Career:</strong> Data Analyst, Data Scientist</p>
        `;
    }

    else if (course === "ai") {
        details.innerHTML = `
            <h3>🤖 Artificial Intelligence</h3>
            <p>Learn AI, robotics, and deep learning.</p>
            <p><strong>Duration:</strong> 4 Years</p>
            <p><strong>Career:</strong> AI Engineer, ML Engineer</p>
        `;
    }

    else if (course === "com") {
        details.innerHTML = `
            <h3>💼 Commerce</h3>
            <p>Study accounting, business, and economics.</p>
            <p><strong>Duration:</strong> 3 Years</p>
            <p><strong>Career:</strong> Accountant, Banker</p>
        `;
    }
}