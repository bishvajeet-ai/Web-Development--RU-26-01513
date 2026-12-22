// Load the student details from student.json and fill the page
fetch('student.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('name').textContent = data.name;
    document.title = data.name + ' - Portfolio';
    document.getElementById('about-text').textContent = data.about;

    const educationList = document.getElementById('education-list');
    data.education.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      educationList.appendChild(li);
    });

    const skillList = document.getElementById('skill-list');
    data.skills.forEach(skill => {
      const li = document.createElement('li');
      li.textContent = skill;
      skillList.appendChild(li);
    });

    const email = document.getElementById('email');
    email.textContent = data.email;
    email.href = 'mailto:' + data.email;

    const github = document.getElementById('github');
    github.textContent = data.githubLabel;
    github.href = data.github;

    document.getElementById('footer-text').textContent = '© ' + data.year + ' ' + data.name;
  })
  .catch(error => console.error('Could not load student.json:', error));