{
  const heading = document.getElementById('headContainer');
  const card = document.getElementById('card');
  const demo = document.getElementById('demo');

  const btn = document.getElementsByTagName('button');
  const nav = document.getElementById('nav');
  const home = document.getElementById("home");
  home.addEventListener('click', () => {
 nav.style.display="block"
    nav.style.width = "100%"
    nav.style.display="flex"
  });
 

const contact = document.getElementById('contact');
const objective = document.getElementById('objective');
const education = document.getElementById('education');
const skills = document.getElementById('skills');
const activities = document.getElementById('activities');
const awards = document.getElementById('awards');
const languages = document.getElementById('language');
const hobbies = document.getElementById('hobbies');
const references = document.getElementById('references');

  const date = document.getElementById("dateText").innerHTML = new Date().toDateString();



// Event listeners for each section
contact.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  heading.style.display = "none";
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Contact Information</h2>
  <p>Address: 9No Lakkhyarchar, Chakaria, Cox's Bazar</p>
  <p>Phone: <a href="tel:+8801879738562">+8801879-738562</a></p>
  <p>Email: <a href="mailto:mayenmh004@gmail.com">mayenmh004@gmail.com</a></p>
  <p>LinkedIn: <a href="https://www.linkedin.com/in/mayen-uddin-hasan-2576bb245/">mayen-uddin-hasan</a></p>
  `;
  
});

objective.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Objective</h2>
  <p>I am a recent marketing graduate with a strong foundation in branding, and market research. Passionate 
about creating impactful strategies and engaging campaigns, I bring creativity and analytical thinking to 
every project. I’m eager to contribute to innovative teams where I can grow and drive meaningful results.</p>
  `;
});
experience.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Experience:</h2>
  <h3>Marketing Executive:</h3><br>
  <p><b>City Library</b>, Chakaria, Cox's Bazar<br> Bangladesh</p><br>
  <p>Conducted market research to identify customer needs and trends.<br>
 Engaged with clients to promote services and gather feedback.<br>
 Implemented both digital and traditional marketing strategies.
</p><br>

<h3>Intern:</h3>
<p><b>Southeast Bank PLC</b>  Chakaria, Cox's Bazar, Bangladesh
</p><br>
<p>
Assisted with account opening, customer service, and documentation accuracy.<br>

 Managed card issuance processes and supported day-to-day banking operations.<br>

Collaborated with senior officers to enhance customer experience.
</p>
<br>
<h3>Column Writer:</h3>
<br>
<b>Various National Newspapers (Ittefaq, Jaijaidin, Alokito Bangladesh, Daily Songram, etc)</b>
<br>
<p>
 Wrote and published impactful columns on marketing trends and social issues.<br> 
Recognized for thought leadership and in-depth analysis by multiple publication.<br> 
<br> Developed content to raise awareness and spark public discourse</p>

  `;
});
education.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Education</h2>
<ul>
  <li><b> BBA in Marketing, Islamic University, Kushtia, CGPA: 3.31 out of 4.00 </b><br> Year Completion : 2023
<br> Date of result published: 5th June, 2024</li>
  <li><b>HSC in Business Studies, Hazera Taju Degree College, Chattagram<br> GPA : 3.75 out of 5.00<br>
Year Completion : 2017</b></li>
  <li><b> SSC in Business Studies, Chakaria Grammar School, Chattagram<br> GPA :4.11 out of 5.00 <br> Year 
completion : 2015</b></li>
  `;
});

skills.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Professional Skills</h2><br>
  <ul>
    <li>Campaign Planning & Execution</li>
    <li>Customer Relationship Management</li>
    <li>Market Research & Competitor Analysis</li>
    <li>Communication with Clients & Partners</li>
    <li>Team Collaboration & Coordination</li>
  </ul>
  <br>
  <h3>
  Technical Skills:
  </h3>
<br>
  <ul>
  <li>Google Sheets </li>
  <li>Microsoft Office Suite</li>
  <li>MS Excel </li>
  <li>MS Word </li>
   <li>PowerPoint </li>
  </ul>
  `;
});


activities.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignItems = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Extracurricular Activities</h2><br>
  <p><b>Cox's Bazar Student’s Forum, IU </b> Joint Secretary <br>
   <b>Vice President
Bangladesh Young Column Writer Forum </b><br><br>
 General Member
 Platform for Writing  - 
Supporting young columnists in developing their writing skills. - 
Creating opportunities for publication in newspapers and online platforms. 
<br><br> Organizing Training and Workshops - 
Conducting seminars and workshops with experienced writers and journalists. - 
Teaching writing techniques, analytical skills, and research methods.  
Youth Development and Leadership Community | Executive Team Member - 
A voluntary organization aimed at helping young people develop their skills.
</p>
  `;
});

awards.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Awards & Achievements</h2>
  <ul>
    <li>Best Writer Award 
    Bangladesh Young Column Writer Forum, IU </li>
    <li>Awarded in Dec 2021 & Mar 2022 for excellence in column writing. </li>
  </ul>
  `;
});

languages.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>Languages</h2>
  <ul>
    <li>Bangla (Native)</li>
    <li>English (Fluent)</li>
    <li>Hindi (Conversational)</li>
  </ul>
  `;
});


references.addEventListener('click', () => {
  card.style.display = 'block';
  card.style.alignContent = 'center';
  demo.style.textAlign = 'center';
  nav.style.display = "none";
  demo.innerHTML = `
  <h2>References</h2><br>
  <p><b>Md. Sadiqul Azad</b><br>
  Assistant Professor<br>
  Department of Marketing<br>
  Islamic University, Kushtia<br>
  Email: sadiqul@mkt.iu.ac.bd<br>
  Cell: +8801716-280586</p><br>
  <p><b>Shah Alam Kabir Pramanik</b><br>
  Assistant Professor<br>
  Department of Marketing<br>
  Islamic University, Kushtia<br>
  Email: kabir@mkt.iu.ac.bd<br>
  Cell: +8801724-053988</p>
  `
});
}




