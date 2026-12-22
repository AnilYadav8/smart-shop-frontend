
import React, { useEffect, useMemo, useState } from "react";

// Support tickets browser ke localStorage mein save honge.
const STORAGE_KEY = "smartshop_support_tickets";

// Support agents
const supportAgents = [
  "Rahul Sharma",
  "Priya Verma",
  "Amit Kumar",
  "Neha Singh",
];

// Ticket status options
const statusOptions = [
  "Open",
  "In Progress",
  "Waiting for User",
  "Resolved",
  "Closed",
];

// Priority options
const priorityOptions = ["Low", "Medium", "High", "Urgent"];

// Demo tickets - first time page open hone par show honge.
const demoTickets = [
  {
    id: "SP001",
    subject: "Unable to login",
    company: "ABC Technologies",
    requester: "Rahul",
    email: "rahul@example.com",
    category: "Login Issue",
    description: "I am unable to login to my company account.",
    priority: "High",
    status: "Open",
    agent: "Rahul Sharma",
    createdAt: new Date().toISOString(),
    firstResponseAt: null,
    replies: [],
  },
  {
    id: "SP002",
    subject: "Payment issue",
    company: "Smart Retail",
    requester: "Amit",
    email: "amit@example.com",
    category: "Payment",
    description: "Payment is showing pending even after successful payment.",
    priority: "Urgent",
    status: "In Progress",
    agent: "Priya Verma",
    createdAt: new Date().toISOString(),
    firstResponseAt: new Date().toISOString(),
    replies: [
      {
        sender: "Admin",
        message: "We are checking your payment issue.",
        date: new Date().toISOString(),
      },
    ],
  },
  {
    id: "SP003",
    subject: "Inventory not updating",
    company: "Digital Store",
    requester: "Neha",
    email: "neha@example.com",
    category: "Inventory",
    description: "Updated stock is not reflecting in the inventory.",
    priority: "Medium",
    status: "Resolved",
    agent: "Amit Kumar",
    createdAt: new Date().toISOString(),
    firstResponseAt: new Date().toISOString(),
    replies: [],
  },
];

function SupportManagement() {
  // -----------------------------
  // 1. STATES
  // -----------------------------

  const [tickets, setTickets] = useState(() => {
    const savedTickets = localStorage.getItem(STORAGE_KEY);

    return savedTickets ? JSON.parse(savedTickets) : demoTickets;
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");

  const [newTicket, setNewTicket] = useState({
    subject: "",
    company: "",
    requester: "",
    email: "",
    category: "General",
    description: "",
    priority: "Medium",
  });

  // -----------------------------
  // 2. SAVE TICKETS
  // -----------------------------

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  }, [tickets]);

  // -----------------------------
  // 3. SUPPORT OVERVIEW
  // -----------------------------

  const totalTickets = tickets.length;

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const progressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const waitingTickets = tickets.filter(
    (ticket) => ticket.status === "Waiting for User"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) =>
      ticket.status === "Resolved" || ticket.status === "Closed"
  ).length;

  // -----------------------------
  // 4. SEARCH AND FILTER
  // -----------------------------

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        ticket.id.toLowerCase().includes(searchText) ||
        ticket.subject.toLowerCase().includes(searchText) ||
        ticket.company.toLowerCase().includes(searchText) ||
        ticket.requester.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        ticket.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, search, statusFilter, priorityFilter]);

  // -----------------------------
  // 5. CREATE NEW TICKET
  // -----------------------------

  const handleCreateTicket = (event) => {
    event.preventDefault();

    const ticket = {
      ...newTicket,
      id: `SP${Date.now().toString().slice(-6)}`,
      status: "Open",
      agent: "",
      createdAt: new Date().toISOString(),
      firstResponseAt: null,
      replies: [],
    };

    setTickets((previousTickets) => [ticket, ...previousTickets]);

    setNewTicket({
      subject: "",
      company: "",
      requester: "",
      email: "",
      category: "General",
      description: "",
      priority: "Medium",
    });

    setShowCreateForm(false);
  };

  // -----------------------------
  // 6. UPDATE TICKET
  // -----------------------------

  const updateTicket = (ticketId, updatedValues) => {
    setTickets((previousTickets) =>
      previousTickets.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, ...updatedValues }
          : ticket
      )
    );

    // Selected ticket ko bhi update karte hain,
    // taaki details modal mein latest data dikhe.
    setSelectedTicket((previousTicket) =>
      previousTicket && previousTicket.id === ticketId
        ? { ...previousTicket, ...updatedValues }
        : previousTicket
    );
  };

  // -----------------------------
  // 7. ASSIGN SUPPORT AGENT
  // -----------------------------

  const handleAssignAgent = (ticketId, agentName) => {
    updateTicket(ticketId, { agent: agentName });
  };

  // -----------------------------
  // 8. UPDATE STATUS
  // -----------------------------

  const handleStatusChange = (ticketId, newStatus) => {
    updateTicket(ticketId, { status: newStatus });
  };

  // -----------------------------
  // 9. UPDATE PRIORITY
  // -----------------------------

  const handlePriorityChange = (ticketId, newPriority) => {
    updateTicket(ticketId, { priority: newPriority });
  };

  // -----------------------------
  // 10. ADMIN REPLY SYSTEM
  // -----------------------------

  const handleSendReply = () => {
    if (!selectedTicket || !replyMessage.trim()) {
      return;
    }

    const currentTime = new Date().toISOString();

    const newReply = {
      sender: "Admin",
      message: replyMessage.trim(),
      date: currentTime,
    };

    const updatedReplies = [
      ...(selectedTicket.replies || []),
      newReply,
    ];

    const updatedValues = {
      replies: updatedReplies,

      // First reply ka time sirf ek baar save hoga.
      firstResponseAt:
        selectedTicket.firstResponseAt || currentTime,
    };

    updateTicket(selectedTicket.id, updatedValues);
    setReplyMessage("");
  };

  // -----------------------------
  // 11. RESPONSE TIME TRACKING
  // -----------------------------

  const getResponseTime = (ticket) => {
    if (!ticket.firstResponseAt) {
      return "Not responded";
    }

    const created = new Date(ticket.createdAt).getTime();
    const responded = new Date(ticket.firstResponseAt).getTime();

    const minutes = Math.max(
      0,
      Math.floor((responded - created) / 60000)
    );

    if (minutes < 60) {
      return `${minutes} min`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  // -----------------------------
  // 12. DELETE TICKET
  // -----------------------------

  const handleDeleteTicket = (ticketId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    setTickets((previousTickets) =>
      previousTickets.filter((ticket) => ticket.id !== ticketId)
    );

    setSelectedTicket(null);
  };

  // -----------------------------
  // 13. SUPPORT ANALYTICS
  // -----------------------------

  const getPriorityCount = (priority) => {
    return tickets.filter(
      (ticket) => ticket.priority === priority
    ).length;
  };

  const getStatusPercentage = (count) => {
    if (totalTickets === 0) return 0;

    return Math.round((count / totalTickets) * 100);
  };

  const averageResponseMinutes = useMemo(() => {
    const respondedTickets = tickets.filter(
      (ticket) => ticket.firstResponseAt
    );

    if (respondedTickets.length === 0) return null;

    const totalMinutes = respondedTickets.reduce((total, ticket) => {
      const created = new Date(ticket.createdAt).getTime();
      const responded = new Date(ticket.firstResponseAt).getTime();

      return total + Math.max(0, (responded - created) / 60000);
    }, 0);

    return Math.round(totalMinutes / respondedTickets.length);
  }, [tickets]);

  // -----------------------------
  // 14. HELPER FUNCTIONS
  // -----------------------------

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString();
  };

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  const getPriorityClass = (priority) => {
    return priority.toLowerCase();
  };

  // -----------------------------
  // 15. UI
  // -----------------------------

  return (
    <div className="support-page">
      <div className="support-header">
        <div>
          <h1>Support Management</h1>
          <p>Manage customer tickets, complaints and support requests.</p>
        </div>

        {/* <button
          className="primary-btn"
          onClick={() => setShowCreateForm(true)}
        >
          + Create Ticket
        </button> */}
      </div>

      {/* SUPPORT OVERVIEW */}

      <div className="support-stats">
        <div className="support-stat-card">
          <span>Total Tickets</span>
          <h2>{totalTickets}</h2>
          <small>All support requests</small>
        </div>

        <div className="support-stat-card">
          <span>Open Tickets</span>
          <h2>{openTickets}</h2>
          <small>Need attention</small>
        </div>

        <div className="support-stat-card">
          <span>In Progress</span>
          <h2>{progressTickets}</h2>
          <small>Currently being handled</small>
        </div>

        <div className="support-stat-card">
          <span>Waiting for User</span>
          <h2>{waitingTickets}</h2>
          <small>Awaiting customer response</small>
        </div>

        <div className="support-stat-card">
          <span>Resolved / Closed</span>
          <h2>{resolvedTickets}</h2>
          <small>Completed tickets</small>
        </div>
      </div>

      {/* SUPPORT ANALYTICS */}

      <div className="support-panel">
        <div className="panel-heading">
          <div>
            <h2>Support Analytics</h2>
            <p>Ticket status and priority summary</p>
          </div>
        </div>

        <div className="analytics-grid">
          <div className="analytics-box">
            <h3>Status Overview</h3>

            {statusOptions.map((status) => {
              const count = tickets.filter(
                (ticket) => ticket.status === status
              ).length;

              const percentage = getStatusPercentage(count);

              return (
                <div className="analytics-row" key={status}>
                  <div className="analytics-label">
                    <span>{status}</span>
                    <strong>{count}</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="analytics-box">
            <h3>Priority Overview</h3>

            {priorityOptions.map((priority) => {
              const count = getPriorityCount(priority);
              const percentage = getStatusPercentage(count);

              return (
                <div className="analytics-row" key={priority}>
                  <div className="analytics-label">
                    <span>{priority}</span>
                    <strong>{count}</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className={`progress-fill ${getPriorityClass(priority)}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="analytics-box response-box">
            <h3>Average First Response</h3>

            <h2>
              {averageResponseMinutes === null
                ? "—"
                : `${averageResponseMinutes} min`}
            </h2>

            <p>Average time taken to send the first admin reply.</p>
          </div>
        </div>
      </div>

      {/* TICKET LIST */}

      <div className="support-panel">
        <div className="panel-heading">
          <div>
            <h2>Ticket Management</h2>
            <p>Search, filter and manage all support tickets.</p>
          </div>

          <span className="ticket-count">
            {filteredTickets.length} Tickets
          </span>
        </div>

        {/* SEARCH AND FILTERS */}

        <div className="support-filters">
          <input
            type="text"
            placeholder="Search ID, subject, company or requester..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>

            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option value="All">All Priorities</option>

            {priorityOptions.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        {/* TICKET TABLE */}

        <div className="table-wrapper">
          <table className="support-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Company</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned Agent</th>
                <th>Created</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTickets.length > 0 ? (
                filteredTickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>{ticket.id}</td>

                    <td>
                      <strong>{ticket.subject}</strong>
                    </td>

                    <td>{ticket.company}</td>

                    <td>
                      <span
                        className={`priority-badge ${getPriorityClass(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>
                    </td>

                    <td>{ticket.agent || "Not Assigned"}</td>

                    <td>{formatDate(ticket.createdAt)}</td>

                    <td>
                      <button
                        className="view-btn"
                        onClick={() => setSelectedTicket(ticket)}
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-message">
                    No support tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE TICKET MODAL */}

      {showCreateForm && (
        <div
          className="modal-overlay"
          onClick={() => setShowCreateForm(false)}
        >
          <div
            className="support-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <h2>Create Support Ticket</h2>

              <button onClick={() => setShowCreateForm(false)}>
                ×
              </button>
            </div>

            <form onSubmit={handleCreateTicket}>
              <div className="form-grid">
                <label>
                  Subject
                  <input
                    required
                    value={newTicket.subject}
                    onChange={(event) =>
                      setNewTicket({
                        ...newTicket,
                        subject: event.target.value,
                      })
                    }
                    placeholder="Enter issue subject"
                  />
                </label>

                <label>
                  Company Name
                  <input
                    required
                    value={newTicket.company}
                    onChange={(event) =>
                      setNewTicket({
                        ...newTicket,
                        company: event.target.value,
                      })
                    }
                    placeholder="Enter company name"
                  />
                </label>

                <label>
                  Requester Name
                  <input
                    required
                    value={newTicket.requester}
                    onChange={(event) =>
                      setNewTicket({
                        ...newTicket,
                        requester: event.target.value,
                      })
                    }
                    placeholder="Enter requester name"
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    required
                    value={newTicket.email}
                    onChange={(event) =>
                      setNewTicket({
                        ...newTicket,
                        email: event.target.value,
                      })
                    }
                    placeholder="Enter email"
                  />
                </label>

                <label>
                  Category
                  <select
                    value={newTicket.category}
                    onChange={(event) =>
                      setNewTicket({
                        ...newTicket,
                        category: event.target.value,
                      })
                    }
                  >
                    <option>General</option>
                    <option>Login Issue</option>
                    <option>Payment</option>
                    <option>Inventory</option>
                    <option>Technical Issue</option>
                    <option>Account Issue</option>
                  </select>
                </label>

                <label>
                  Priority
                  <select
                    value={newTicket.priority}
                    onChange={(event) =>
                      setNewTicket({
                        ...newTicket,
                        priority: event.target.value,
                      })
                    }
                  >
                    {priorityOptions.map((priority) => (
                      <option key={priority}>{priority}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="full-label">
                Description
                <textarea
                  required
                  rows="4"
                  value={newTicket.description}
                  onChange={(event) =>
                    setNewTicket({
                      ...newTicket,
                      description: event.target.value,
                    })
                  }
                  placeholder="Describe the issue..."
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TICKET DETAILS MODAL */}

      {selectedTicket && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedTicket(null)}
        >
          <div
            className="support-modal details-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>{selectedTicket.subject}</h2>
                <p>{selectedTicket.id}</p>
              </div>

              <button onClick={() => setSelectedTicket(null)}>
                ×
              </button>
            </div>

            <div className="ticket-details-grid">
              <div>
                <span>Company</span>
                <strong>{selectedTicket.company}</strong>
              </div>

              <div>
                <span>Requester</span>
                <strong>{selectedTicket.requester}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{selectedTicket.email}</strong>
              </div>

              <div>
                <span>Category</span>
                <strong>{selectedTicket.category}</strong>
              </div>

              <div>
                <span>Created At</span>
                <strong>{formatDate(selectedTicket.createdAt)}</strong>
              </div>

              <div>
                <span>First Response Time</span>
                <strong>{getResponseTime(selectedTicket)}</strong>
              </div>
            </div>

            <div className="description-box">
              <h3>Issue Description</h3>
              <p>{selectedTicket.description}</p>
            </div>

            {/* ASSIGN AGENT */}

            <div className="management-fields">
              <label>
                Assign Support Agent
                <select
                  value={selectedTicket.agent || ""}
                  onChange={(event) =>
                    handleAssignAgent(
                      selectedTicket.id,
                      event.target.value
                    )
                  }
                >
                  <option value="">Select Agent</option>

                  {supportAgents.map((agent) => (
                    <option key={agent} value={agent}>
                      {agent}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Update Priority
                <select
                  value={selectedTicket.priority}
                  onChange={(event) =>
                    handlePriorityChange(
                      selectedTicket.id,
                      event.target.value
                    )
                  }
                >
                  {priorityOptions.map((priority) => (
                    <option key={priority}>{priority}</option>
                  ))}
                </select>
              </label>

              <label>
                Update Status
                <select
                  value={selectedTicket.status}
                  onChange={(event) =>
                    handleStatusChange(
                      selectedTicket.id,
                      event.target.value
                    )
                  }
                >
                  {statusOptions.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>

            {/* REPLY CONVERSATION */}

            <div className="conversation-section">
              <h3>Conversation</h3>

              <div className="conversation-list">
                {selectedTicket.replies?.length > 0 ? (
                  selectedTicket.replies.map((reply, index) => (
                    <div className="reply-card" key={index}>
                      <div className="reply-heading">
                        <strong>{reply.sender}</strong>
                        <small>{formatDate(reply.date)}</small>
                      </div>

                      <p>{reply.message}</p>
                    </div>
                  ))
                ) : (
                  <p className="no-replies">
                    No replies yet. Send the first response.
                  </p>
                )}
              </div>

              <label className="full-label">
                Write a Reply
                <textarea
                  rows="3"
                  value={replyMessage}
                  onChange={(event) =>
                    setReplyMessage(event.target.value)
                  }
                  placeholder="Type your response..."
                />
              </label>

              <button
                className="primary-btn reply-btn"
                onClick={handleSendReply}
                disabled={!replyMessage.trim()}
              >
                Send Reply
              </button>
            </div>

            <div className="modal-actions">
              <button
                className="delete-btn"
                onClick={() => handleDeleteTicket(selectedTicket.id)}
              >
                Delete Ticket
              </button>

              <button
                className="secondary-btn"
                onClick={() => setSelectedTicket(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPONENT CSS */}

      <style>{`
        .support-page {
          padding: 24px;
          color: #252b36;
          background: #f7f8fc;
          min-height: 100vh;
        }

        .support-header, .panel-heading, .modal-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }

        .support-header {
          margin-bottom: 24px;
        }

        .support-header h1 {
          margin: 0 0 7px;
          font-size: 26px;
        }

        .support-header p, .panel-heading p {
          color: #7b8494;
          margin: 0;
          font-size: 14px;
        }

        .primary-btn, .secondary-btn, .delete-btn, .view-btn {
          border: 0;
          border-radius: 7px;
          padding: 10px 16px;
          cursor: pointer;
          font-weight: 600;
        }

        .primary-btn {
          color: white;
          background: #f47b20;
        }

        .primary-btn:hover {
          background: #dd6814;
        }

        .primary-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .secondary-btn {
          background: #edf0f5;
          color: #394150;
        }

        .delete-btn {
          background: #fff0f0;
          color: #d43b3b;
        }

        .view-btn {
          background: #fff1e6;
          color: #e66c16;
          padding: 7px 13px;
        }

        .support-stats {
          display: grid;
          grid-template-columns: repeat(5, minmax(140px, 1fr));
          gap: 15px;
          margin-bottom: 22px;
        }

        .support-stat-card, .support-panel {
          background: white;
          border: 1px solid #edf0f4;
          border-radius: 12px;
          padding: 19px;
          box-shadow: 0 3px 12px rgba(20, 30, 50, .035);
        }

        .support-stat-card span {
          color: #737d8d;
          font-size: 13px;
        }

        .support-stat-card h2 {
          margin: 10px 0 5px;
          font-size: 27px;
        }

        .support-stat-card small {
          color: #929aa7;
        }

        .support-panel {
          margin-bottom: 22px;
        }

        .panel-heading {
          margin-bottom: 20px;
        }

        .panel-heading h2 {
          margin: 0 0 6px;
          font-size: 18px;
        }

        .ticket-count {
          background: #fff1e6;
          color: #e66c16;
          border-radius: 20px;
          padding: 7px 12px;
          font-size: 12px;
          font-weight: 700;
        }

        .analytics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
        }

        .analytics-box {
          padding: 16px;
          background: #fafbfc;
          border: 1px solid #edf0f4;
          border-radius: 10px;
        }

        .analytics-box h3 {
          font-size: 15px;
          margin: 0 0 18px;
        }

        .analytics-row {
          margin-bottom: 15px;
        }

        .analytics-label {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin-bottom: 7px;
        }

        .progress-track {
          height: 7px;
          background: #e9edf2;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: #f47b20;
          border-radius: 10px;
        }

        .progress-fill.low { background: #22a06b; }
        .progress-fill.medium { background: #d6a52d; }
        .progress-fill.high { background: #e87932; }
        .progress-fill.urgent { background: #dc4242; }

        .response-box h2 {
          font-size: 32px;
          color: #e66c16;
          margin: 20px 0 10px;
        }

        .response-box p {
          color: #7b8494;
          font-size: 13px;
          line-height: 1.5;
        }

        .support-filters {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 12px;
          margin-bottom: 18px;
        }

        .support-filters input,
        .support-filters select,
        .support-modal input,
        .support-modal select,
        .support-modal textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #dfe4eb;
          border-radius: 7px;
          padding: 10px 12px;
          background: white;
          color: #303846;
          font: inherit;
          outline: none;
        }

        .support-modal input:focus,
        .support-modal select:focus,
        .support-modal textarea:focus,
        .support-filters input:focus,
        .support-filters select:focus {
          border-color: #f47b20;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .support-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 900px;
          font-size: 13px;
        }

        .support-table th {
          background: #f8f9fb;
          color: #6f7887;
          text-align: left;
          padding: 13px 12px;
          font-weight: 600;
        }

        .support-table td {
          padding: 14px 12px;
          border-bottom: 1px solid #edf0f4;
          white-space: nowrap;
        }

        .status-badge, .priority-badge {
          display: inline-block;
          border-radius: 20px;
          padding: 5px 9px;
          font-size: 11px;
          font-weight: 700;
        }

        .status-badge.open {
          background: #fff1e6;
          color: #d76a16;
        }

        .status-badge.in-progress {
          background: #eaf1ff;
          color: #356acb;
        }

        .status-badge.waiting-for-user {
          background: #fff8dd;
          color: #a17a10;
        }

        .status-badge.resolved {
          background: #e6f7ee;
          color: #218653;
        }

        .status-badge.closed {
          background: #edf0f4;
          color: #657080;
        }

        .priority-badge.low {
          background: #e6f7ee;
          color: #218653;
        }

        .priority-badge.medium {
          background: #fff8dd;
          color: #a17a10;
        }

        .priority-badge.high {
          background: #fff0e4;
          color: #d76a16;
        }

        .priority-badge.urgent {
          background: #ffe9e9;
          color: #d13c3c;
        }

        .empty-message, .no-replies {
          text-align: center;
          padding: 25px !important;
          color: #87909e;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(20, 27, 39, .55);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .support-modal {
          background: white;
          width: 100%;
          max-width: 650px;
          max-height: 90vh;
          overflow-y: auto;
          padding: 24px;
          border-radius: 13px;
          box-shadow: 0 15px 50px rgba(0, 0, 0, .18);
        }

        .details-modal {
          max-width: 800px;
        }

        .modal-heading {
          margin-bottom: 22px;
        }

        .modal-heading h2 {
          font-size: 20px;
          margin: 0 0 5px;
        }

        .modal-heading p {
          margin: 0;
          color: #8992a0;
          font-size: 13px;
        }

        .modal-heading button {
          border: 0;
          background: transparent;
          font-size: 28px;
          color: #697383;
          cursor: pointer;
        }

        .form-grid, .ticket-details-grid, .management-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .support-modal label {
          display: block;
          color: #485160;
          font-size: 13px;
          font-weight: 600;
        }

        .support-modal label input,
        .support-modal label select,
        .support-modal label textarea {
          margin-top: 7px;
        }

        .full-label {
          margin-top: 16px;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid #edf0f4;
        }

        .ticket-details-grid {
          background: #f8f9fb;
          padding: 15px;
          border-radius: 9px;
          margin-bottom: 18px;
        }

        .ticket-details-grid div span {
          display: block;
          color: #87909e;
          font-size: 12px;
          margin-bottom: 6px;
        }

        .ticket-details-grid div strong {
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .description-box {
          padding: 16px;
          border: 1px solid #edf0f4;
          border-radius: 9px;
          margin-bottom: 18px;
        }

        .description-box h3,
        .conversation-section h3 {
          font-size: 15px;
          margin: 0 0 10px;
        }

        .description-box p {
          color: #687383;
          line-height: 1.6;
          font-size: 14px;
          margin: 0;
        }

        .management-fields {
          margin-bottom: 22px;
        }

        .conversation-section {
          border-top: 1px solid #edf0f4;
          padding-top: 20px;
        }

        .conversation-list {
          max-height: 220px;
          overflow-y: auto;
          margin-bottom: 15px;
        }

        .reply-card {
          background: #f7f8fc;
          border: 1px solid #edf0f4;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 10px;
        }

        .reply-heading {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          font-size: 13px;
        }

        .reply-heading small {
          color: #8992a0;
        }

        .reply-card p {
          margin: 9px 0 0;
          color: #596474;
          font-size: 13px;
          line-height: 1.5;
        }

        .reply-btn {
          margin-top: 12px;
        }

        @media (max-width: 1000px) {
          .support-stats {
            grid-template-columns: repeat(3, 1fr);
          }

          .analytics-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 650px) {
          .support-page {
            padding: 14px;
          }

          .support-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .support-stats {
            grid-template-columns: 1fr 1fr;
          }

          .analytics-grid,
          .support-filters,
          .form-grid,
          .ticket-details-grid,
          .management-fields {
            grid-template-columns: 1fr;
          }

          .support-modal {
            padding: 17px;
          }
        }
      `}</style>
    </div>
  );
}

export default SupportManagement;
