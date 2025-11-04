export const textData = {
  // App branding
  appName: "Her Foundation",
  appSubtitle: "Admin Dashboard",
  
  // Navigation
  navigation: {
    management: "Management",
    doctors: "Doctors",
    users: "Users", 
    consultations: "Consultations",
    analytics: "Analytics",
    content: "Content",
    prescriptions: "Prescriptions",
    notifications: "Notifications",
    profile: "Profile",
    roleBasedAccess: "Role-Based Access",
    logout: "Logout"
  },

  // Dashboard stats
  stats: {
    totalDoctors: "Total Doctors",
    approved: "Approved",
    pending: "Pending",
    totalPatients: "Total Patients",
    fromLastMonth: "from last month",
    approvalRate: "approval rate",
    pendingApproval: "Pending approval",
    amongAllDoctors: "Among all doctors"
  },

  // Doctors page
  doctors: {
    title: "Doctors",
    subtitle: "Manage doctor profiles and license verification",
    addDoctor: "Add Doctor",
    searchPlaceholder: "Search doctors",
    allStatus: "All Status",
    upload: "Upload",
    tableHeaders: {
      doctor: "Doctor",
      specialization: "Speciality",
      status:'License status',
      patients: "Patients",
      startDate: "Start Date",
      actions: "Actions"
    },
    status: {
      approved: "Approved",
      pending: "Pending",
      rejected: "Rejected"
    },
    actions: {
      edit: "Edit",
      viewHistory: "View History",
      delete: "Delete",
      approve: "Approve",
      reject: "Reject"
    }
  },

  // Users page
  users: {
    title: "Users",
    subtitle: "Manage users profiles",
    noOfUsers: "No of Users",
    totalUsers: "Total Users",
    searchPlaceholder: "Search user",
    allUsers: "All Users",
    patients: "Patients",
    admin: "Admin",
    tableHeaders: {
      name: "Name",
      lastVisit: "Last Visit",
      status: "Status",
      actions: "Actions"
    },
    status: {
      active: "Active",
      banned: "Banned",
      pending: "Pending"
    },
    actions: {
      edit: "Edit",
      ban: "Ban",
      viewHistory: "View History",
      delete: "Delete"
    }
  },

  // Consultations page
  consultations: {
    title: "Consultation",
    subtitle: "Manage consultations and bookings",
    totalConsultations: "Total Consultations",
    assigned: "Assigned",
    searchPlaceholder: "Search Consultee",
    consultationQueue: "Consultation Queue",
    consultationStatus: "Consultation Status",
    tableHeaders: {
      name: "Name",
      date: "Date",
      status: "Status",
      action: "Action"
    },
    status: {
      pending: "Pending",
      completed: "Completed",
      cancelled: "Cancelled",
      ongoing: "On going"
    },
    actions: {
      reassign: "Reassign",
      reject: "Reject"
    }
  },

  // Analytics page
  analytics: {
    title: "Analytics",
    subtitle: "Analyze operational data for smarter decisions",
    engagement: "Engagement",
    healthTrends: "Health Trends",
    usageData: "Usage Data",
    dailyUsers: "Daily Users",
    weeklyUsers: "Weekly Users",
    monthlyUsers: "Monthly Users",
    retentionRate: "Retention Rate",
    activeUsers: "Active Users",
    appointmentsBooked: "Appointments Booked",
    conditions: {
      dysmenorrhea: "Dysmenorrhea",
      amenorrhea: "Amenorrhea",
      menorrhagia: "Menorrhagia",
      premenstrualSyndrome: "Premenstrual Syndrome",
      irregularMenstrual: "Irregular Menstrual Cycles"
    }
  },

  // Content page
  content: {
    title: "Content",
    subtitle: "Manage educational content",
    noOfUsers: "No of Users",
    publishedPost: "Published Post",
    pending: "Pending",
    topCategories: "Top Categories",
    drafts: "Drafts",
    content: "Content",
    newPost: "New Post",
    blogPost: "Blog Post",
    video: "Video",
    searchPlaceholder: "Search content",
    all: "All",
    tag: "Tag",
    posts: "Posts",
    published: "Published",
    draft: "Draft",
    actions: {
      edit: "Edit",
      remove: "Remove"
    }
  },

  // Prescriptions page
  prescriptions: {
    title: "Prescription & Recommendation",
    subtitle: "Manage Prescriptions and Recommendation",
    totalPrescriptions: "Total Prescriptions",
    searchPlaceholder: "Search",
    tableHeaders: {
      doctor: "Doctor",
      medication: "Medication",
      frequency: "Frequency",
      dates: "Dates",
      actions: "Actions"
    },
    actions: {
      viewDetails: "View Details"
    }
  },

  // Notifications page
  notifications: {
    title: "Notification Log",
    subtitle: "Manage users profiles",
    totalNotificationSent: "Total Notification Sent",
    scheduledNotifications: "Scheduled Notifications",
    activeNotifications: "Active Notifications",
    failedDelivery: "Failed Delivery",
    createNotification: "Create Notification",
    searchPlaceholder: "Search notification log",
    all: "All",
    date: "Date",
    audience: "Audience",
    tableHeaders: {
      title: "Title",
      sentOn: "Sent On",
      audience: "Audience",
      status: "Status",
      actions: "Actions"
    },
    status: {
      sent: "Sent",
      failed: "Failed",
      pending: "Pending",
      scheduled: "Scheduled"
    },
    actions: {
      edit: "Edit",
      duplicate: "Duplicate",
      delete: "Delete"
    },
    audiences: {
      allUsers: "All Users",
      bannedUsers: "Banned Users",
      administrator: "Administrator"
    }
  },

  // Profile page
  profile: {
    title: "Profile",
    name: "Name",
    firstName: "First Name",
    lastName: "Last Name",
    username: "Username",
    contactInfo: "Contact Info",
    email: "Email",
    passwordManagement: "Password Management",
    changePassword: "Change Password",
    confirmPassword: "Confirm Password",
    saveUpdate: "Save Update",
    placeholders: {
      firstName: "Patrica",
      lastName: "Jones",
      username: "Patjones",
      email: "patricajones@email.com"
    }
  },

  // Role Based Access page
  roleAccess: {
    title: "Role Based Access",
    addUser: "Add User",
    searchPlaceholder: "Search user",
    all: "All",
    administrator: "Administrator",
    moderator: "Moderator",
    editor: "Editor",
    contributor: "Contributor",
    bulkActions: "Bulk Actions",
    apply: "Apply",
    changeRoleTo: "Change role to",
    change: "Change",
    tableHeaders: {
      name: "Name",
      role: "Role",
      actions: "Actions"
    },
    actions: {
      changeRoleTo: "Change role to",
      removeUser: "Remove User"
    }
  },

  // Common
  common: {
    loading: "Loading...",
    noData: "No data available",
    error: "An error occurred",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    search: "Search",
    filter: "Filter",
    export: "Export",
    import: "Import"
  }
};

export type TextData = typeof textData;
