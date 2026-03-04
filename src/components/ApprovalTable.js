import React from 'react';

const ApprovalTable = () => {
  const requests = [
    { id: 'REQ-10234', member: 'John Mwangi', type: 'Loan Application' },
    { id: 'REQ-10178', member: 'Mary Njoroge', type: 'Statement Request' },
    { id: 'REQ-10089', member: 'Peter Otieno', type: 'ATM Replacement' },
  ];

  return (
    <table className="approval-table">
      <thead>
        <tr>
          <th>Request ID</th>
          <th>Member Name</th>
          <th>Request Type</th>
          <th>Documents</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((req) => (
          <tr key={req.id}>
            <td>{req.id}</td>
            <td className="member-name">{req.member}</td>
            <td>{req.type}</td>
            <td>
              <span className="doc-link">
                <i className="far fa-file-pdf"></i> View Files
              </span>
            </td>
            <td>
              <button className="approve-btn">Approve</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ApprovalTable;