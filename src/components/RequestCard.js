import React from 'react';

const RequestCard = ({ id, type, status, date, statusType }) => {
  const statusClass = statusType === 'pending' ? 'status-pending' : 'status-review';
  const statusIcon = statusType === 'pending' ? 'fa-hourglass-half' : 'fa-spinner';

  return (
    <div className="request-card">
      <div className="request-info">
        <div className="request-id">{id}</div>
        <div className="request-badges">
          <span className="request-type">{type}</span>
          <span className={`status-badge ${statusClass}`}>
            <i className={`fas ${statusIcon}`}></i> {status}
          </span>
        </div>
        <div className="request-date">
          <i className="far fa-calendar-alt"></i> Submitted On {date}
        </div>
      </div>
    </div>
  );
};

export default RequestCard;