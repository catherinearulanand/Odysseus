/* -------------------------------------------------------------------------- */
/* ODYSSEUS SMART CLASSROOM SYSTEM — CORE ENGINE (V5 UPDATE)                  */
/* Reduced Font Weights, Extended Left Panel, Large Header, Faculty Initials  */
/* -------------------------------------------------------------------------- */

(function () {
  'use strict';

  const STORAGE_KEY = 'odysseus_v5_system_state';

  // Master Dataset
  const INITIAL_DATA = {
    currentScreen: 'landing',
    activeTab: 'view-credit',
    selectedDayFilter: 'Monday',
    activeSlot: null,

    user: {
      name: 'Alex Vance',
      email: 'alex.vance@university.edu',
      dept: 'CS Year 3 • Credit-Based Path'
    },

    timeSlots: [
      { id: 'S1', label: '08:00 - 09:30 AM' },
      { id: 'S2', label: '09:30 - 11:00 AM' },
      { id: 'S3', label: '11:15 - 12:45 PM' },
      { id: 'S4', label: '01:30 - 03:00 PM' },
      { id: 'S5', label: '03:15 - 04:45 PM' }
    ],

    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],

    // Teachers with Faculty Initials metadata
    teachers: [
      {
        id: 'T1',
        name: 'Prof. John von Neumann',
        initials: 'JVN',
        dept: 'Mathematics & Computer Science',
        subject: 'MATH301 — Linear Algebra',
        gradientClass: 'card-gradient-pink',
        prefRate: '96.5%',
        bookedSeats: 63,
        maxSeats: 65,
        location: 'Room 1403',
        schedules: [
          { day: 'Monday', slotId: 'S1', timeLabel: '08:00 - 09:30 AM' },
          { day: 'Wednesday', slotId: 'S2', timeLabel: '09:30 - 11:00 AM' },
          { day: 'Friday', slotId: 'S2', timeLabel: '09:30 - 11:00 AM' }
        ]
      },
      {
        id: 'T2',
        name: 'Prof. Alan Turing',
        initials: 'AT',
        dept: 'Computer Science',
        subject: 'CS101 — Data Structures',
        gradientClass: 'card-gradient-blue',
        prefRate: '98.2%',
        bookedSeats: 58,
        maxSeats: 65,
        location: 'Lab 302',
        schedules: [
          { day: 'Monday', slotId: 'S2', timeLabel: '09:30 - 11:00 AM' },
          { day: 'Wednesday', slotId: 'S1', timeLabel: '08:00 - 09:30 AM' },
          { day: 'Friday', slotId: 'S4', timeLabel: '01:30 - 03:00 PM' }
        ]
      },
      {
        id: 'T3',
        name: 'Dr. Ada Lovelace',
        initials: 'AL',
        dept: 'Computer Science',
        subject: 'CS202 — Advanced Algorithms',
        gradientClass: 'card-gradient-amber',
        prefRate: '94.0%',
        bookedSeats: 64,
        maxSeats: 65,
        location: 'Room 105',
        schedules: [
          { day: 'Tuesday', slotId: 'S3', timeLabel: '11:15 - 12:45 PM' },
          { day: 'Thursday', slotId: 'S2', timeLabel: '09:30 - 11:00 AM' }
        ]
      },
      {
        id: 'T4',
        name: 'Prof. Claude Shannon',
        initials: 'CS',
        dept: 'Electrical Engineering',
        subject: 'EE101 — Digital Systems',
        gradientClass: 'card-gradient-teal',
        prefRate: '95.8%',
        bookedSeats: 61,
        maxSeats: 65,
        location: 'Auditorium A1',
        schedules: [
          { day: 'Monday', slotId: 'S4', timeLabel: '01:30 - 03:00 PM' },
          { day: 'Wednesday', slotId: 'S3', timeLabel: '11:15 - 12:45 PM' },
          { day: 'Thursday', slotId: 'S1', timeLabel: '08:00 - 09:30 AM' }
        ]
      },
      {
        id: 'T5',
        name: 'Dr. Grace Hopper',
        initials: 'GH',
        dept: 'Computer Science',
        subject: 'CS101 — Data Structures Lab',
        gradientClass: 'card-gradient-violet',
        prefRate: '97.5%',
        bookedSeats: 62,
        maxSeats: 65,
        location: 'Lab 302',
        schedules: [
          { day: 'Tuesday', slotId: 'S1', timeLabel: '08:00 - 09:30 AM' },
          { day: 'Thursday', slotId: 'S4', timeLabel: '01:30 - 03:00 PM' },
          { day: 'Friday', slotId: 'S3', timeLabel: '11:15 - 12:45 PM' }
        ]
      },
      {
        id: 'T6',
        name: 'Prof. Donald Knuth',
        initials: 'DK',
        dept: 'Computer Science',
        subject: 'CS202 — Concrete Mathematics',
        gradientClass: 'card-gradient-coral',
        prefRate: '93.1%',
        bookedSeats: 65,
        maxSeats: 65,
        location: 'Room 204',
        schedules: [
          { day: 'Monday', slotId: 'S3', timeLabel: '11:15 - 12:45 PM' },
          { day: 'Tuesday', slotId: 'S4', timeLabel: '01:30 - 03:00 PM' }
        ]
      }
    ],

    assignedTimetable: {
      'Monday_S1': { teacherId: 'T1', subject: 'MATH301', room: 'Room 1403' },
      'Wednesday_S1': { teacherId: 'T2', subject: 'CS101', room: 'Lab 302' },
      'Thursday_S1': { teacherId: 'T4', subject: 'EE101', room: 'Auditorium A1' }
    },

    syllabus: {
      CS101: [
        { seq: 1, title: 'Arrays & Memory Allocation', hours: 8, lab: '35 Workstations', desc: 'Row-major ordering, memory addresses, dynamic array resizing algorithms.' },
        { seq: 2, title: 'Linked Lists & Pointer Arithmetic', hours: 10, lab: '35 Workstations', desc: 'Singly and doubly linked lists, node allocation, cycle detection.' },
        { seq: 3, title: 'Stacks, Queues & Expression Trees', hours: 8, lab: 'None (Lecture)', desc: 'LIFO & FIFO operational semantics, postfix expression evaluation.' },
        { seq: 4, title: 'Binary Search Trees & AVL Rotations', hours: 14, lab: '35 Workstations', desc: 'Tree balancing, height preservation, tree traversal recursion.' }
      ],
      CS202: [
        { seq: 1, title: 'Asymptotic Analysis & Master Theorem', hours: 6, lab: 'None (Lecture)', desc: 'Big-O, Omega, and Theta mathematical bounds for recursive calls.' },
        { seq: 2, title: 'Dynamic Programming & Memoization', hours: 16, lab: '35 Workstations', desc: 'Optimal substructure, overlapping subproblems, knapsack problems.' }
      ],
      EE101: [
        { seq: 1, title: 'Boolean Algebra & Logic Gates', hours: 8, lab: 'Breadboard Lab', desc: 'De Morgan’s theorems, Karnaugh map minimizations, TTL logic.' },
        { seq: 2, title: 'Sequential Circuit Design & Flip-Flops', hours: 12, lab: 'Breadboard Lab', desc: 'SR, D, JK flip-flops, state machine clock synchronizations.' }
      ],
      MATH301: [
        { seq: 1, title: 'Vector Spaces & Subspaces', hours: 10, lab: 'None (Lecture)', desc: 'Linear independence, basis vectors, subspace dimensions.' },
        { seq: 2, title: 'Eigenvalues & Matrix Diagonalization', hours: 12, lab: 'MATLAB Terminal', desc: 'Characteristic equations, eigenspaces, spectral decomposition.' }
      ]
    }
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not parse local storage state:', e);
    }
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // Helper to resolve Faculty Initials (e.g. Grace Hopper -> GH)
  function getFacultyInitials(teacher) {
    if (teacher && teacher.initials) return teacher.initials;
    if (!teacher || !teacher.name) return 'FC';
    const cleanName = teacher.name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.)\s+/, '').trim();
    const parts = cleanName.split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* -------------------------------------------------------------------------- */
  /* ROUTER & NAVIGATION                                                         */
  /* -------------------------------------------------------------------------- */
  function navigateTo(screenId) {
    const screens = document.querySelectorAll('.app-screen');
    screens.forEach(s => s.classList.remove('active'));

    const target = document.getElementById(`screen-${screenId}`);
    if (target) {
      target.classList.add('active');
      state.currentScreen = screenId;
      saveState();
    }
  }

  function initNavTabs() {
    const tabs = document.querySelectorAll('.nav-link');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const targetViewId = e.target.getAttribute('data-target');
        
        tabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');

        const views = document.querySelectorAll('.view-section');
        views.forEach(v => v.style.display = 'none');

        const targetView = document.getElementById(targetViewId);
        if (targetView) {
          targetView.style.display = 'block';
          state.activeTab = targetViewId;
          saveState();

          if (targetViewId === 'view-syllabus') {
            renderSyllabusView();
          }
        }
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /* DAY FILTERING & SHINY DARK GRADIENT TEACHER CARDS                         */
  /* -------------------------------------------------------------------------- */
  function selectFilterDay(day) {
    state.selectedDayFilter = day;
    saveState();

    const dayBtns = document.querySelectorAll('.day-tab-btn');
    dayBtns.forEach(btn => {
      if (btn.getAttribute('data-day') === day) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    state.days.forEach(d => {
      const th = document.getElementById(`th-${d}`);
      if (th) {
        if (d === day) th.classList.add('active-day-col');
        else th.classList.remove('active-day-col');
      }
    });

    const statusText = document.getElementById('left-pane-status-text');
    if (statusText) {
      statusText.innerHTML = `Showing faculty available for <strong>${day}</strong>.`;
    }

    renderTeacherGradientCards();
  }

  function renderTeacherGradientCards() {
    const container = document.getElementById('teacher-gradient-list');
    if (!container) return;

    container.innerHTML = '';
    const activeDay = state.selectedDayFilter || 'Monday';

    let availableList = [];
    state.teachers.forEach(t => {
      const dayScheds = t.schedules.filter(s => s.day === activeDay);
      dayScheds.forEach(s => {
        availableList.push({ teacher: t, schedule: s });
      });
    });

    if (availableList.length === 0) {
      container.innerHTML = `<p class="caption" style="padding: 16px; text-align: center; color: var(--color-slate);">No faculty slots scheduled for ${activeDay}. Try selecting another day above.</p>`;
      return;
    }

    availableList.forEach(item => {
      const t = item.teacher;
      const s = item.schedule;
      const card = document.createElement('div');
      
      const isFull = t.bookedSeats >= t.maxSeats;
      const gradientClass = isFull ? 'card-gradient-grey' : t.gradientClass;
      card.className = `teacher-gradient-card ${gradientClass}`;

      const seatsLeft = t.maxSeats - t.bookedSeats;
      const seatsLabel = isFull ? 'FULL (65/65 Capacity)' : `${t.bookedSeats}/${t.maxSeats} seats (${seatsLeft} left)`;

      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div class="tg-name">${t.name}</div>
          <span style="font-weight: 700; font-size: 0.8rem; background: rgba(255,255,255,0.2); padding: 2px 6px; border-radius: 4px;">Initials: ${getFacultyInitials(t)}</span>
        </div>
        <div class="tg-slot-timing">📅 ${activeDay} • ${s.timeLabel}</div>
        <div class="tg-subject">${t.subject}</div>
        <div class="tg-meta">
          <div style="display: flex; justify-content: space-between;">
            <span><strong>Pref. Match:</strong> ${t.prefRate} <em style="font-size:0.75rem; opacity:0.7;">(bookings &amp; trends)</em></span>
            <span><strong>Location:</strong> ${t.location}</span>
          </div>
          <div style="margin-top: 4px;">
            <span><strong>Capacity:</strong> ${seatsLabel}</span>
          </div>
        </div>
      `;

      if (!isFull) {
        card.addEventListener('click', () => {
          if (!state.activeSlot) {
            state.activeSlot = { day: activeDay, slotId: s.slotId, slotLabel: s.timeLabel };
          }
          assignTeacherToActiveSlot(t, s);
        });
      }

      container.appendChild(card);
    });
  }

  /* -------------------------------------------------------------------------- */
  /* TIMETABLE GRID — FACULTY INITIALS RENDERING IN TABLE CELLS                 */
  /* Requirement: "Initials of the faculty would alone do in the table - e.g. GH" */
  /* -------------------------------------------------------------------------- */
  function renderTimetableGrid() {
    const tbody = document.getElementById('credit-timetable-body');
    if (!tbody) return;

    tbody.innerHTML = '';

    state.timeSlots.forEach(slot => {
      const tr = document.createElement('tr');

      const tdTime = document.createElement('td');
      tdTime.className = 'time-col';
      tdTime.textContent = slot.label;
      tr.appendChild(tdTime);

      state.days.forEach(day => {
        const td = document.createElement('td');
        td.className = 'timetable-cell';

        const cellKey = `${day}_${slot.id}`;
        const assignment = state.assignedTimetable[cellKey];
        const isActiveSlot = state.activeSlot && state.activeSlot.day === day && state.activeSlot.slotId === slot.id;

        if (isActiveSlot) {
          td.classList.add('cell-active-slot');
          td.innerHTML = `
            <div style="font-size: 0.8rem; font-weight: 600; color: #FFFFFF; text-align: center; margin-top: 18px;">
              [ ACTIVE SLOT ]<br><span style="font-size: 0.75rem;">Select faculty &larr;</span>
            </div>
          `;
        } else if (assignment) {
          const teacher = state.teachers.find(t => t.id === assignment.teacherId);
          const gradientClass = teacher ? teacher.gradientClass : 'card-gradient-blue';
          const initials = getFacultyInitials(teacher);

          td.innerHTML = `
            <div class="cell-gradient-assigned ${gradientClass}">
              <div>
                <div class="cell-assigned-initials">${initials}</div>
                <div class="cell-assigned-room" style="margin-top: 4px;">${assignment.subject} • ${assignment.room}</div>
              </div>
              <button type="button" class="btn-remove-slot" onclick="event.stopPropagation(); window.OdysseusApp.removeSlotAssignment('${cellKey}');">
                &times; Remove
              </button>
            </div>
          `;
        } else {
          td.classList.add('cell-empty');
          td.innerHTML = `<span class="caption" style="display: block; text-align: center; margin-top: 30px; color: var(--color-slate);">+ Assign</span>`;
          td.addEventListener('click', () => {
            selectFilterDay(day);
            setActiveSlot(day, slot);
          });
        }

        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });
  }

  function setActiveSlot(day, slot) {
    state.activeSlot = { day: day, slotId: slot.id, slotLabel: slot.label };
    saveState();
    renderTimetableGrid();

    const prompt = document.getElementById('active-slot-prompt');
    if (prompt) prompt.textContent = `Target: ${day} (${slot.label}). Click faculty card on left.`;

    showToast(`Active Slot: ${day} (${slot.label}). Choose faculty card on left.`);
  }

  function assignTeacherToActiveSlot(teacher, scheduleObj) {
    const targetDay = scheduleObj ? scheduleObj.day : (state.activeSlot ? state.activeSlot.day : state.selectedDayFilter);
    const targetSlotId = scheduleObj ? scheduleObj.slotId : (state.activeSlot ? state.activeSlot.slotId : 'S1');

    const cellKey = `${targetDay}_${targetSlotId}`;

    state.assignedTimetable[cellKey] = {
      teacherId: teacher.id,
      subject: teacher.subject.split('—')[0].trim(),
      room: teacher.location
    };

    if (teacher.bookedSeats < teacher.maxSeats) {
      teacher.bookedSeats += 1;
    }

    state.activeSlot = null;
    saveState();

    renderTeacherGradientCards();
    renderTimetableGrid();

    const prompt = document.getElementById('active-slot-prompt');
    if (prompt) prompt.textContent = 'Click any cell to assign faculty.';

    const initials = getFacultyInitials(teacher);
    showToast(`Assigned [${initials}] ${teacher.name} to ${targetDay}! Seats: (${teacher.bookedSeats}/${teacher.maxSeats}).`);
  }

  function removeSlotAssignment(cellKey) {
    const assignment = state.assignedTimetable[cellKey];
    if (assignment) {
      const teacher = state.teachers.find(t => t.id === assignment.teacherId);
      if (teacher && teacher.bookedSeats > 0) {
        teacher.bookedSeats -= 1;
      }
      delete state.assignedTimetable[cellKey];
      saveState();
      renderTeacherGradientCards();
      renderTimetableGrid();
      showToast('Slot assignment removed.');
    }
  }

  function submitTimetable() {
    const totalAssigned = Object.keys(state.assignedTimetable).length;
    if (totalAssigned === 0) {
      alert('Please assign at least one classroom slot before submitting.');
      return;
    }
    showToast(`Timetable submitted successfully! ${totalAssigned} slots locked into academic database.`);
  }

  /* -------------------------------------------------------------------------- */
  /* SYLLABUS VIEW                                                              */
  /* -------------------------------------------------------------------------- */
  function renderSyllabusView() {
    const select = document.getElementById('syllabus-course-select');
    const container = document.getElementById('syllabus-sequence-container');
    if (!select || !container) return;

    const courseCode = select.value;
    const modules = state.syllabus[courseCode] || [];

    container.innerHTML = '';

    modules.forEach(m => {
      const div = document.createElement('div');
      div.className = 'syllabus-item';
      
      const formattedSeq = m.seq < 10 ? `0${m.seq}` : `${m.seq}`;

      div.innerHTML = `
        <div class="seq-number">${formattedSeq}</div>
        <div style="flex: 1;">
          <h3 style="color: #FFFFFF;">${m.title}</h3>
          <p style="font-size: var(--font-size-body-small); margin-top: 4px; color: var(--color-slate);">${m.desc}</p>
          <div style="margin-top: 8px; font-size: var(--font-size-caption); color: var(--color-charcoal); display: flex; gap: 16px; font-weight: 600;">
            <span>Lecture Hours: ${m.hours} hrs</span>
            <span>Lab Requirement: ${m.lab}</span>
          </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <button type="button" class="btn btn-ghost btn-sm" onclick="window.OdysseusApp.moveSyllabus('${courseCode}', ${m.seq}, -1)">▲ Up</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="window.OdysseusApp.moveSyllabus('${courseCode}', ${m.seq}, 1)">▼ Down</button>
        </div>
      `;

      container.appendChild(div);
    });
  }

  function moveSyllabus(courseCode, seq, dir) {
    const list = state.syllabus[courseCode];
    if (!list) return;
    const idx = list.findIndex(m => m.seq === seq);
    if (idx === -1) return;
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const temp = list[idx];
    list[idx] = list[targetIdx];
    list[targetIdx] = temp;

    list.forEach((m, i) => m.seq = i + 1);

    saveState();
    renderSyllabusView();
    showToast(`Sequence reordered for ${courseCode}.`);
  }

  /* -------------------------------------------------------------------------- */
  /* INITIALIZATION                                                             */
  /* -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavTabs();
    
    const btnEnterStudent = document.getElementById('btn-enter-student');
    if (btnEnterStudent) {
      btnEnterStudent.addEventListener('click', () => navigateTo('signin'));
    }

    selectFilterDay(state.selectedDayFilter || 'Monday');
    renderTimetableGrid();
    renderSyllabusView();

    navigateTo(state.currentScreen || 'landing');
  });

  // Public Namespace
  window.OdysseusApp = {
    navigateTo: navigateTo,
    showToast: showToast,
    handleSignIn: function () {
      navigateTo('main');
      showToast('Welcome to Odysseus, Alex Vance!');
    },
    selectFilterDay: selectFilterDay,
    removeSlotAssignment: removeSlotAssignment,
    submitTimetable: submitTimetable,
    renderSyllabusView: renderSyllabusView,
    moveSyllabus: moveSyllabus,
    resetAllData: function () {
      if (confirm('Reset system state back to default university values?')) {
        localStorage.removeItem(STORAGE_KEY);
        state = JSON.parse(JSON.stringify(INITIAL_DATA));
        saveState();
        selectFilterDay('Monday');
        renderTimetableGrid();
        renderSyllabusView();
        showToast('System data reset to defaults.');
      }
    },
    openAddModuleModal: function () {
      const select = document.getElementById('syllabus-course-select');
      const courseCode = select ? select.value : 'CS101';
      alert(`Add module dialog for ${courseCode}.`);
    },
    closeModal: function () {
      const overlay = document.getElementById('app-modal-overlay');
      if (overlay) overlay.classList.remove('active');
    }
  };

})();
