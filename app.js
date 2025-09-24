import './components/app-header.js';
import './components/user-card.js';
import './components/app-footer.js';
import './components/slu-info.js';

const app = document.getElementById('app');

const header = document.createElement('app-header');
const footer = document.createElement('app-footer');

const main = document.createElement('main');

const user1 = document.createElement('user-card');
user1.setAttribute('name', 'Dr. Edward J. Feser');
user1.setAttribute('role', 'President of SLU');
user1.setAttribute('img-src', 'https://www.slu.edu/about/leadership/president/-img/feser-portrait-ii-min.jpg');

const user2 = document.createElement('user-card');
user2.setAttribute('name', 'Dr. Gregory Triplett');
user2.setAttribute('role', 'Dean of Science & Engineering');
user2.setAttribute('img-src', 'https://www.slu.edu/news/img/gregory-triplett-960.jpg');

const sluInfo = document.createElement('slu-info');
sluInfo.setAttribute('title', 'About SLU');
sluInfo.setAttribute('description', 'Founded in 1818, Saint Louis University is one of the oldest and most prestigious Catholic universities in the U.S. It offers a world-class education with a strong commitment to community and service.');

main.append(user1, user2, sluInfo);
app.append(header, main, footer);
