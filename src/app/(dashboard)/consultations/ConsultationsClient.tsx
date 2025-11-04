"use client";

import React, { useEffect, useState } from 'react';
import { Consultation, getConsultations } from '@/services/api/consultations';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Users,
  UserCheck,
  Clock,
  Search,
  AlertTriangle,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
} from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';
import { Loader2 } from 'lucide-react';

type Props = {
  initialData?: Consultation[];
  initialCount?: number;
};

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: textData.consultations.status.pending },
  { value: 'completed', label: textData.consultations.status.completed },
  { value: 'cancelled', label: textData.consultations.status.cancelled },
  { value: 'ongoing', label: textData.consultations.status.ongoing },
];

export default function ConsultationsClient({ initialData = [], initialCount = 0 }: Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('queue');

  const [consultations, setConsultations] = useState<Consultation[]>(initialData);
  const [totalConsultationsCount, setTotalConsultationsCount] = useState(initialCount || 0);
  const [loading, setLoading] = useState(false);
  const [loadedFromCache, setLoadedFromCache] = useState(false);

  const [limit, setLimit] = useState<number>(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('consultations_limit') : null;
    return raw ? Number(raw) : 10;
  });
  const [offset, setOffset] = useState<number>(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('consultations_offset') : null;
    return raw ? Number(raw) : 0;
  });

  useEffect(() => {
    // load cache if present
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('consultations_list') : null;
      const rawCount = typeof window !== 'undefined' ? localStorage.getItem('consultations_totalCount') : null;
      if (raw) {
        const parsed = JSON.parse(raw) as Consultation[];
        setConsultations(parsed);
        setTotalConsultationsCount(rawCount ? Number(rawCount) : parsed.length);
        setLoadedFromCache(true);
      }
    } catch (e) {
      console.warn('failed to load consultations cache', e);
    }
  }, []);

  const fetchConsultations = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await getConsultations({ limit, offset });
      const fetched = res.data || [];
      const fetchedStr = JSON.stringify(fetched);
      const storedStr = typeof window !== 'undefined' ? localStorage.getItem('consultations_list') : null;
      const changed = storedStr !== fetchedStr;
      if (changed) {
        setConsultations(fetched);
        setTotalConsultationsCount(res.count || fetched.length || 0);
        try {
          localStorage.setItem('consultations_list', fetchedStr);
          localStorage.setItem('consultations_totalCount', String(res.count || fetched.length || 0));
        } catch (e) {
          console.warn('Failed to update consultations cache', e);
        }
      } else if (consultations.length === 0) {
        setConsultations(fetched);
        setTotalConsultationsCount(res.count || fetched.length || 0);
      }
    } catch (e) {
      console.error('Failed to fetch consultations', e);
    } finally {
      setLoading(false);
    }
  }, [limit, offset, consultations.length]);

  useEffect(() => {
    // initial fetch only if no cache
    if (!loadedFromCache) fetchConsultations();
    // always refetch when fetchConsultations identity changes (limit/offset/consultations length)
  }, [loadedFromCache, fetchConsultations]);

  const filteredConsultations = consultations.filter((consultation) => {
    const patientId = consultation.patientId || '';
    const matchesSearch = String(patientId).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || consultation.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{textData.consultations.status.pending}</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{textData.consultations.status.completed}</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{textData.consultations.status.cancelled}</Badge>;
      case 'ongoing':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{textData.consultations.status.ongoing}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const assignedConsultations = consultations.filter((c) => c.status === 'completed' || c.status === 'ongoing').length;
  const pendingConsultations = consultations.filter((c) => c.status === 'pending').length;

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title={textData.consultations.totalConsultations}
          value={totalConsultationsCount}
          subtitle={"+ 3 from last month"}
          icon={Users}
        />
        <StatsCard
          title={textData.consultations.assigned}
          value={assignedConsultations}
          subtitle="71.1% approval rate"
          variant="success"
        />
        <StatsCard
          title={textData.stats.pending}
          value={pendingConsultations}
          subtitle="Pending approval"
          variant="warning"
          icon={Clock}
        />
        <StatsCard
          title={textData.stats.totalPatients}
          value={totalConsultationsCount}
          subtitle="Among all doctors"
          icon={UserCheck}
        />
      </div>

      {/* Consultations Management */}
      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{textData.consultations.title}</h1>
            <p className="text-muted-foreground">{textData.consultations.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-muted-foreground">Limit</label>
            <Input
              type="number"
              value={String(limit)}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value || 10));
                setLimit(v);
                localStorage.setItem('consultations_limit', String(v));
                setOffset(0);
                localStorage.setItem('consultations_offset', '0');
              }}
              disabled={loading}
              className="w-20"
            />
            <CustomButton
              size="sm"
              onClick={() => {
                const next = offset + limit;
                setOffset(next);
                localStorage.setItem('consultations_offset', String(next));
              }}
              disabled={loading || offset + limit >= totalConsultationsCount}
            >
              Next
            </CustomButton>
            <CustomButton
              size="sm"
              onClick={() => {
                const prev = Math.max(0, offset - limit);
                setOffset(prev);
                localStorage.setItem('consultations_offset', String(prev));
              }}
              disabled={loading || offset === 0}
            >
              Prev
            </CustomButton>
            <CustomButton size="sm" variant="outline" onClick={() => fetchConsultations()} disabled={loading} className="ml-2">
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="animate-spin w-4 h-4" /> Refreshing
                </span>
              ) : (
                'Refresh'
              )}
            </CustomButton>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={textData.consultations.searchPlaceholder}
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

        {/* Tabs */}
        <div className="flex gap-2">
          <CustomButton variant={activeTab === 'queue' ? 'default' : 'outline'} onClick={() => setActiveTab('queue')}>
            {textData.consultations.consultationQueue}
          </CustomButton>
          <CustomButton variant={activeTab === 'status' ? 'default' : 'outline'} onClick={() => setActiveTab('status')}>
            {textData.consultations.consultationStatus}
          </CustomButton>
        </div>

        {/* Consultations Table */}
        <div className="">
          {loading && consultations.length === 0 ? (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="animate-spin w-6 h-6 mr-2" />
              <span className="text-muted-foreground">Loading consultations…</span>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{textData.consultations.tableHeaders.name}</TableHead>
                  <TableHead>{textData.consultations.tableHeaders.date}</TableHead>
                  <TableHead className="text-center">{textData.consultations.tableHeaders.action}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredConsultations.map((consultation) => (
                  <TableRow key={consultation.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={'/placeholder-avatar.svg'} alt={consultation.patientId} />
                          <AvatarFallback className="bg-primary/10 text-primary font-medium">
                            {String(consultation.patientId).split(' ').map((n: string) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{consultation.patientId}</p>
                          <p className="text-sm text-muted-foreground">{consultation.patientId}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{consultation.createdAt ? new Date(consultation.createdAt).toLocaleString() : '-'}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        {consultation.status === 'pending' && (
                          <>
                            <CustomButton size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                              {textData.consultations.actions.reassign}
                            </CustomButton>
                            <CustomButton size="sm" variant="destructive">
                              {textData.consultations.actions.reject}
                            </CustomButton>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
