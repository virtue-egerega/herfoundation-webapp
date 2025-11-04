"use client";

import React, { useState } from 'react';
import { textData } from '@/data/text';
import StatsCard from '@/components/ui/stats-card';
import CustomSelect from '@/components/ui/custom-select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Bell,
  Calendar,
  AlertTriangle,
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Copy,
  Trash2
} from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';

// Mock data for notifications
const mockNotifications = [
  {
    id: 1,
    title: "Do not Forget to Log Today's Symptoms",
    sentOn: "27th June 2025",
    audience: "All Users",
    status: "sent"
  },
  {
    id: 2,
    title: "Jennifer Okoro",
    sentOn: "05th May 2025",
    audience: "Banned Users",
    status: "failed"
  },
  {
    id: 3,
    title: "Monthly Wellness Tips: Eat with Your Cycle",
    sentOn: "12th April 2025",
    audience: "All Users",
    status: "sent"
  },
  {
    id: 4,
    title: "Cycle Insight Dashboard Revamp",
    sentOn: "26th June 2025",
    audience: "Administrator",
    status: "pending"
  },
  {
    id: 5,
    title: "New Vetting Policy Update",
    sentOn: "31st March 2025",
    audience: "Administrator",
    status: "scheduled"
  }
];

const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'date', label: 'Date' },
  { value: 'status', label: 'Status' },
  { value: 'audience', label: 'Audience' }
];

const NotificationsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredNotifications = mockNotifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.audience.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sent':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Sent</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Failed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
      case 'scheduled':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Scheduled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const totalSent = mockNotifications.filter(n => n.status === 'sent').length;
  const scheduled = mockNotifications.filter(n => n.status === 'scheduled').length;
  const active = mockNotifications.filter(n => n.status === 'sent' || n.status === 'pending').length;
  const failed = mockNotifications.filter(n => n.status === 'failed').length;

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title={textData.notifications.totalNotificationSent}
          value="678"
          subtitle="+ 3 from last month"
          icon={Bell}
        />
        <StatsCard
          title={textData.notifications.scheduledNotifications}
          value="24"
          subtitle="+ 3 from last month"
          variant="info"
          icon={Calendar}
        />
        <StatsCard
          title={textData.notifications.activeNotifications}
          value="12"
          subtitle="+ 3 from last month"
          variant="success"
          icon={Bell}
        />
        <StatsCard
          title={textData.notifications.failedDelivery}
          value="4"
          subtitle="+ 3 from last month"
          variant="warning"
          icon={AlertTriangle}
        />
      </div>

      {/* Notifications Management */}
      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{textData.notifications.title}</h1>
            <p className="text-muted-foreground">{textData.notifications.subtitle}</p>
          </div>
          <CustomButton className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            {textData.notifications.createNotification}
          </CustomButton>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={textData.notifications.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <CustomSelect
            options={filterOptions}
            value={filterType}
            onValueChange={setFilterType}
            placeholder="All"
            className="w-40"
          />
        </div>

        {/* Notifications Table */}
        <div className="">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{textData.notifications.tableHeaders.title}</TableHead>
                <TableHead>{textData.notifications.tableHeaders.sentOn}</TableHead>
                <TableHead>{textData.notifications.tableHeaders.audience}</TableHead>
                <TableHead>{textData.notifications.tableHeaders.status}</TableHead>
                <TableHead className="text-center">{textData.notifications.tableHeaders.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNotifications.map((notification) => (
                <TableRow key={notification.id}>
                  <TableCell>
                    <p className="font-medium">{notification.title}</p>
                  </TableCell>
                  <TableCell>{notification.sentOn}</TableCell>
                  <TableCell>{notification.audience}</TableCell>
                  <TableCell>{getStatusBadge(notification.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <CustomButton variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </CustomButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
