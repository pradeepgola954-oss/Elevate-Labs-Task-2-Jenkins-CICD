
const http = require('http');

const PORT = 3001;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Elevate Labs | Jenkins CI/CD</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #0b1020;
    color: white;
}

nav {
    padding: 22px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #27304a;
}

.logo {
    font-size: 23px;
    font-weight: bold;
    color: #a5b4fc;
}

.status {
    color: #4ade80;
    font-size: 13px;
}

.hero {
    text-align: center;
    padding: 100px 20px;
    background: radial-gradient(circle, #283b75, #0b1020 70%);
}

.tag {
    color: #a5b4fc;
    border: 1px solid #5366a5;
    padding: 10px 18px;
    border-radius: 30px;
    display: inline-block;
    margin-bottom: 30px;
}

h1 {
    font-size: clamp(35px, 6vw, 58px);
}

h1 span {
    color: #9baaff;
}

.hero h2 {
    margin-top: 20px;
    color: #cbd5e1;
    font-weight: normal;
}

.version {
    display: inline-block;
    background: #293d72;
    padding: 10px 22px;
    border-radius: 30px;
    margin-top: 28px;
    color: #dbe5ff;
}

.hero p {
    margin-top: 20px;
    color: #cbd5e1;
    line-height: 1.8;
}

.btn {
    display: inline-block;
    background: #637cf4;
    padding: 15px 25px;
    border-radius: 8px;
    margin-top: 28px;
    font-weight: bold;
}

.technologies {
    padding: 65px 8%;
    text-align: center;
}

.technologies h2 {
    font-size: 30px;
}

.subtitle {
    color: #94a3b8;
    margin-top: 12px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 18px;
    margin-top: 35px;
}

.card {
    background: #151e35;
    padding: 30px 15px;
    border: 1px solid #27304a;
    border-radius: 12px;
}

.card h3 {
    color: #a5b4fc;
    margin-bottom: 12px;
}

.card p {
    color: #94a3b8;
    font-size: 14px;
}

.success {
    background: #10251f;
    border: 1px solid #285e49;
    padding: 25px;
    border-radius: 12px;
    margin-top: 35px;
    color: #4ade80;
}

footer {
    text-align: center;
    padding: 28px;
    border-top: 1px solid #27304a;
    color: #94a3b8;
    font-size: 13px;
}

@media(max-width: 600px) {
    .hero {
        padding: 75px 18px;
    }

    nav {
        padding: 18px;
    }
}
</style>
</head>

<body>

<nav>
    <div class="logo">◆ Elevate Labs</div>
    <div class="status">● System Online</div>
</nav>

<section class="hero">

    <div class="tag">🚀 DEVOPS INTERNSHIP PROJECT</div>

    <h1>Welcome to <span>Elevate Labs!</span></h1>

    <h2>Jenkins CI/CD Pipeline Project</h2>

    <div class="version">VERSION 2.0</div>

    <p>
        My Node.js Application is Updated Successfully!<br>
        Docker Image Updated Through Jenkins CI/CD Pipeline.<br>
        This is my second Task for CI/CD.
    </p>

    <div class="btn">✓ Deployment Successful</div>

</section>

<section class="technologies">

    <h2>Project Technologies</h2>

    <p class="subtitle">
        Tools used to build and deploy this application
    </p>

    <div class="cards">

        <div class="card">
            <h3>Node.js</h3>
            <p>Application Runtime</p>
        </div>

        <div class="card">
            <h3>Jenkins</h3>
            <p>CI/CD Automation</p>
        </div>

        <div class="card">
            <h3>Docker</h3>
            <p>Containerization</p>
        </div>

        <div class="card">
            <h3>GitHub</h3>
            <p>Source Control</p>
        </div>

    </div>

    <div class="success">
        ✓ CI/CD Pipeline Status: Successful
        <p style="margin-top:12px;color:#94a3b8">
            Build → Test → Docker Build → Docker Hub Push
        </p>
    </div>

</section>

<footer>
    © 2026 Elevate Labs | DevOps Internship Project
    <br><br>
    Built with Node.js + Jenkins + Docker
</footer>

</body>
</html>
    `);
});

server.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});
