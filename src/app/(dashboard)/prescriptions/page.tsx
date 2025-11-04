"use client";

import React, { useState } from 'react';
import { textData } from '@/data/text';
import StatsCard from '@/components/ui/stats-card';
import CustomSelect from '@/components/ui/custom-select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Users,
  UserCheck,
  Clock,
  Search,
  Pill
} from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';

// Mock data for prescriptions
const mockPrescriptions = [
  {
    id: 1,
    doctor: {
      name: "Dr Evelyn Adebayo",
      email: "evelynadebayo@herfoundation.com",
      avatar: "/placeholder-avatar.svg",
      patients: 1
    },
    medication: "Aleve",
    frequency: "3x/day",
    dates: "June 24 - July 5",
    type: "Med - Type"
  },
  {
    id: 2,
    doctor: {
      name: "Dr Fatima Yusuf",
      email: "fatimayusuf@herfoundation.com",
      avatar: "/placeholder-avatar.svg",
      patients: 0
    },
    medication: "Ibuprofen 400mg",
    frequency: "2x/day",
    dates: "Ongoing",
    type: "1 tab"
  },
  {
    id: 3,
    doctor: {
      name: "Dr Samuel Okoro",
      email: "samuelokoro@herfoundation.com",
      avatar: "/placeholder-avatar.svg",
      patients: 3
    },
    medication: "Vitamin D",
    frequency: "Daily",
    dates: "May 1 - June 1",
    type: "1 tab"
  },
  {
    id: 4,
    doctor: {
      name: "Dr Aisha Ibrahim",
      email: "aishaibrahim@herfoundation.com",
      avatar: "/placeholder-avatar.svg",
      patients: 4
    },
    medication: "Paracetamol 500mg",
    frequency: "3x/day",
    dates: "July 2 - July 9",
    type: "1 tab"
  },
  {
    id: 5,
    doctor: {
      name: "Dr Jane Carter",
      email: "evelynadebayo@herfoundation.com",
      avatar: "/placeholder-avatar.svg",
      patients: 5
    },
    medication: "Folic Acid",
    frequency: "Daily",
    dates: "July 1 - August 1",
    type: "1 tab"
  },
  {
    id: 6,
    doctor: {
      name: "Dr Chinedu Eze",
      email: "chinedueze@herfoundation.com",
      avatar: "/placeholder-avatar.svg",
      patients: 6
    },
    medication: "Ferrous Sulfate",
    frequency: "2x/ day",
    dates: "July 3 - August 3",
    type: "2 tab"
  }
];

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' }
];

const PrescriptionsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredPrescriptions = mockPrescriptions.filter(prescription => {
    const matchesSearch = prescription.doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.medication.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title={textData.prescriptions.totalPrescriptions}
          value="12"
          subtitle="+ 3 from last month"
          icon={Pill}
        />
        <StatsCard
          title={textData.stats.approved}
          value="8"
          subtitle="71.1% approval rate"
          variant="success"
        />
        <StatsCard
          title={textData.stats.pending}
          value="4"
          subtitle="Pending approval"
          variant="warning"
          icon={Clock}
        />
        <StatsCard
          title={textData.stats.totalPatients}
          value="678"
          subtitle="Among all doctors"
          icon={UserCheck}
        />
      </div>

      {/* Prescriptions Management */}
      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{textData.prescriptions.title}</h1>
            <p className="text-muted-foreground">{textData.prescriptions.subtitle}</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={textData.prescriptions.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <CustomSelect
            options={statusOptions}
            value={statusFilter}
            onValueChange={setStatusFilter}
            placeholder="All Status"
            className="w-40"
          />
        </div>

        {/* Prescriptions Table */}
        <div className="">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{textData.prescriptions.tableHeaders.doctor}</TableHead>
                <TableHead>{textData.prescriptions.tableHeaders.medication}</TableHead>
                <TableHead>{textData.prescriptions.tableHeaders.frequency}</TableHead>
                <TableHead>{textData.prescriptions.tableHeaders.dates}</TableHead>
                <TableHead className="text-center">{textData.prescriptions.tableHeaders.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPrescriptions.map((prescription) => (
                <TableRow key={prescription.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={prescription.doctor.avatar} alt={prescription.doctor.name} />
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {prescription.doctor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{prescription.doctor.name}</p>
                        <p className="text-sm text-muted-foreground">{prescription.doctor.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{prescription.medication}</p>
                      <p className="text-sm text-muted-foreground">{prescription.type}</p>
                    </div>
                  </TableCell>
                  <TableCell>{prescription.frequency}</TableCell>
                  <TableCell>{prescription.dates}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      <CustomButton variant="outline" size="sm">
                        {textData.prescriptions.actions.viewDetails}
                      </CustomButton>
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

export default PrescriptionsPage;
