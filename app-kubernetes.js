const statusTag = document.querySelector('#request-status');
const requestNote = document.querySelector('#request-note');
const approveButton = document.querySelector('#approve');
const rejectButton = document.querySelector('#reject');

function decideRequest(approved) {
  statusTag.textContent = approved ? 'Approved' : 'Blocked';
  statusTag.className = approved ? 'tag approved' : 'tag blocked';
  requestNote.textContent = approved
    ? 'Access approved by the demo security approver.'
    : 'Access rejected. Update the request before submitting again.';
  approveButton.disabled = true;
  rejectButton.disabled = true;
  document.querySelector('#decision-message').textContent = 'Demo decision recorded. Use Reset demo to try again.';
}

approveButton.addEventListener('click', () => decideRequest(true));
rejectButton.addEventListener('click', () => decideRequest(false));
document.querySelector('#reset-demo').addEventListener('click', () => location.reload());
