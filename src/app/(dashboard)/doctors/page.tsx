"use client";

import React, { useEffect, useState } from 'react';
import { textData } from '@/data/text';
import StatsCard from '@/components/ui/stats-card';
import CustomButton from '@/components/ui/custom-button';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Users,
  UserCheck,
  Clock,
  Plus,
  Search,
  Filter,
  Upload,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  CheckCircle,
  XCircle
} from 'lucide-react';

import { getUsers } from '@/services/api/users';
import { User } from '@/lib/types';
import { formatDate } from '@/lib/utils';

// We'll fetch doctors from the users API (userType=doctor)

const statusOptions = [
  { value: 'all', label: textData.doctors.allStatus },
  { value: 'active', label: textData.doctors.status.approved },
  { value: 'restricted', label: textData.doctors.status.pending },
  { value: 'rejected', label: textData.doctors.status.rejected }
];

const DoctorsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [doctors, setDoctors] = useState<User[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadedFromCache, setLoadedFromCache] = useState(false);

  const [limit, setLimit] = useState<number>(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('doctors_limit') : null;
    return raw ? Number(raw) : 10;
  });
  const [offset, setOffset] = useState<number>(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('doctors_offset') : null;
    return raw ? Number(raw) : 0;
  });

  const prevLimitRef = React.useRef<number>(limit);
  const prevOffsetRef = React.useRef<number>(offset);

  const filteredDoctors = doctors.filter((doctor) => {
    const name = [
      (doctor.firstName || doctor.email),
      (doctor.middleName || ''),
      (doctor.lastName || ''),
    ].join(' ').trim();
    const email = doctor.email || '';
  const specialization = '';

    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(specialization).toLowerCase().includes(searchTerm.toLowerCase());

    const status = doctor.status || '';
    const matchesStatus = statusFilter === '' || status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{textData.doctors.status.approved}</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{textData.doctors.status.pending}</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{textData.doctors.status.rejected}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const approvedCount = doctors.filter((d) => d.status === 'active' || d.status === 'approved').length;
  const pendingCount = doctors.filter((d) => d.status === 'restricted' || d.status === 'pending').length;
  const rejectedCount = doctors.filter((d) => d.status === 'rejected').length;
  const totalPatients = doctors.reduce((sum, d) => {
    const p = d.admin?.patients || 0;
    return sum + Number(p || 0);
  }, 0);

  // Load cached doctors list (offline-first) on mount
  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('doctors_list') : null;
      const rawCount = typeof window !== 'undefined' ? localStorage.getItem('doctors_totalCount') : null;
      if (raw) {
        const parsed = JSON.parse(raw) as User[];
        setDoctors(parsed);
        setTotalCount(rawCount ? Number(rawCount) : parsed.length);
        setLoadedFromCache(true);
      } else {
        setLoadedFromCache(false);
      }
    } catch (e) {
      console.error('Failed to load cached doctors list', e);
      setLoadedFromCache(false);
    }
  }, []);

  // Fetch users from API. Offline-first: if cache exists we skip initial fetch.
  const fetchDoctors = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUsers({ limit, offset, userType: 'doctor' });
      const fetched = res.data || [];
      console.log("::::::::::::: doctors ::::::::", res)
      const fetchedStr = JSON.stringify(fetched);
      const storedStr = typeof window !== 'undefined' ? localStorage.getItem('doctors_list') : null;

      const changed = storedStr !== fetchedStr;

      if (changed) {
        setDoctors(fetched);
        setTotalCount(res.count || fetched.length || 0);
        try {
          localStorage.setItem('doctors_list', fetchedStr);
          localStorage.setItem('doctors_totalCount', String(res.count || fetched.length || 0));
        } catch (e) {
          console.warn('Failed to update doctors cache', e);
        }
      } else {
        // If not changed but state is empty, ensure state is populated
        if (doctors.length === 0) {
          setDoctors(fetched);
          setTotalCount(res.count || fetched.length || 0);
        }
      }
    } catch (e) {
      console.error('Failed to fetch doctors', e);
    } finally {
      setLoading(false);
    }
  }, [limit, offset, doctors.length]);

  // Initial fetch only if no cached data; always fetch when pagination changes
  useEffect(() => {
    const shouldFetchOnMount = !loadedFromCache;
    const limitChanged = prevLimitRef.current !== limit;
    const offsetChanged = prevOffsetRef.current !== offset;

    if (shouldFetchOnMount) {
      fetchDoctors();
    }

    if (limitChanged || offsetChanged) {
      // Fetch page for new pagination
      fetchDoctors();
      prevLimitRef.current = limit;
      prevOffsetRef.current = offset;
    }
  }, [loadedFromCache, fetchDoctors, limit, offset]);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title={textData.stats.totalDoctors}
          value={totalCount}
          subtitle={`+ 3 ${textData.stats.fromLastMonth}`}
          icon={Users}
          trend="up"
          trendValue="+ 3"
        />
        <StatsCard
          title={textData.stats.approved}
          value={approvedCount}
          subtitle={`71.1% ${textData.stats.approvalRate}`}
          variant="success"
          trend="up"
        />
        <StatsCard
          title={textData.stats.pending}
          value={pendingCount}
          subtitle={textData.stats.pendingApproval}
          variant="warning"
          icon={Clock}
        />
        <StatsCard
          title={textData.stats.totalPatients}
          value={totalPatients}
          subtitle={textData.stats.amongAllDoctors}
          icon={UserCheck}
        />
      </div>

      {/* Doctors Management */}
      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{textData.doctors.title}</h1>
            <p className="text-muted-foreground">{textData.doctors.subtitle}</p>
          </div>
          <CustomButton icon={Plus} className="bg-primary hover:bg-primary/90">
            {textData.doctors.addDoctor}
          </CustomButton>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={textData.doctors.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <CustomSelect
            options={statusOptions}
            value={statusFilter}
            onValueChange={val=>setStatusFilter(val!=="all"?val:'')}
            placeholder={textData.doctors.allStatus}
            className="w-40"
          />
          <CustomButton variant="outline" icon={Upload}>
            {textData.doctors.upload}
          </CustomButton>

          
        </div>
        {/* Pagination controls */}
          <div className="ml-auto flex items-center gap-2">
            <label className="text-sm text-muted-foreground">Limit</label>
            <Input
              type="number"
              value={String(limit)}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value || 10));
                setLimit(v);
                localStorage.setItem('doctors_limit', String(v));
                setOffset(0);
                localStorage.setItem('doctors_offset', '0');
              }}
              className="w-20"
            />
            <CustomButton
              size="sm"
              onClick={() => {
                const next = offset + limit;
                setOffset(next);
                localStorage.setItem('doctors_offset', String(next));
              }}
            >
              Next
            </CustomButton>
            <CustomButton
              size="sm"
              onClick={() => {
                const prev = Math.max(0, offset - limit);
                setOffset(prev);
                localStorage.setItem('doctors_offset', String(prev));
              }}
            >
              Prev
            </CustomButton>
          </div>

        {/* Doctors Table */}
        <div className="rounded-lg">
          <Table>
            <TableHeader className='py-4'>
              <TableRow> 
                <TableHead>{textData.doctors.tableHeaders.doctor}</TableHead>
                <TableHead>{textData.doctors.tableHeaders.specialization}</TableHead>
                <TableHead>{textData.doctors.tableHeaders.status}</TableHead>
                <TableHead className="text-center">{textData.doctors.tableHeaders.patients}</TableHead>
                <TableHead>{textData.doctors.tableHeaders.startDate}</TableHead>
                <TableHead className="text-center">{textData.doctors.tableHeaders.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={String((doctor.admin && doctor.admin.avatar) || '/placeholder-avatar.svg')} alt={`${doctor.firstName || ''} ${doctor.lastName || ''}`} />
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {`${(doctor.firstName || '').charAt(0)}${(doctor.lastName || '').charAt(0)}`}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{`${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() || doctor.email}</p>
                        <p className="text-sm text-muted-foreground">{doctor.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{doctor.admin?.specialization || '-'}</TableCell>
                  <TableCell>{doctor.status}</TableCell>
                  <TableCell className="text-center">{doctor.admin?.patients || 0}</TableCell>
                  <TableCell>{formatDate(doctor.createdAt) || '-'}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      {doctor.status !== 'active' && (
                        <div className="flex gap-1">
                          <CustomButton size="sm" className="h-8 px-3 bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {textData.doctors.actions.approve}
                          </CustomButton>
                          <CustomButton size="sm" variant="destructive" className="h-8 px-3">
                            <XCircle className="w-3 h-3 mr-1" />
                            {textData.doctors.actions.reject}
                          </CustomButton>
                        </div>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <CustomButton variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </CustomButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            {textData.doctors.actions.edit}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            {textData.doctors.actions.viewHistory}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            {textData.doctors.actions.delete}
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

export default DoctorsPage;
