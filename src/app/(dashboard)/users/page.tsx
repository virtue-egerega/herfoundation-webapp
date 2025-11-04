"use client";

import React, { useEffect, useState } from 'react';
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
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  Ban
} from 'lucide-react';
import { Loader2 } from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';

import { getUsers } from '@/services/api/users';
import { User } from '@/lib/types';

// We'll fetch users from the API (with userType filter when needed)

const userTypeOptions = [
  { value: 'all', label: 'All' },
  { value: 'users', label: textData.users.patients },
  { value: 'patients', label: textData.users.patients },
  { value: 'admin', label: textData.users.admin }
];

const UsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [userTypeFilter, setUserTypeFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('all');

  const [users, setUsers] = useState<User[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadedFromCache, setLoadedFromCache] = useState(false);

  const [limit, setLimit] = useState<number>(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('users_limit') : null;
    return raw ? Number(raw) : 10;
  });
  const [offset, setOffset] = useState<number>(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('users_offset') : null;
    return raw ? Number(raw) : 0;
  });

  const prevLimitRef = React.useRef<number>(limit);
  const prevOffsetRef = React.useRef<number>(offset);

  const filteredUsers = users.filter((user) => {
    const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email;
    const email = user.email || '';
    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = userTypeFilter === 'all' || user.userType === userTypeFilter;
    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'patients' && user.userType === 'patient') ||
      (activeTab === 'admin' && user.userType === 'admin');

    return matchesSearch && matchesType && matchesTab;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{textData.users.status.active}</Badge>;
      case 'banned':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{textData.users.status.banned}</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{textData.users.status.pending}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const totalUsers = totalCount;
  const approvedUsers = users.filter((u) => u.status === 'active').length;
  const pendingUsers = users.filter((u) => u.status === 'pending').length;
  const totalPatients = users.filter((u) => u.userType === 'patient').length;

  // Load cached users list on mount
  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('users_list') : null;
      const rawCount = typeof window !== 'undefined' ? localStorage.getItem('users_totalCount') : null;
      if (raw) {
        const parsed = JSON.parse(raw) as User[];
        setUsers(parsed);
        setTotalCount(rawCount ? Number(rawCount) : parsed.length);
        setLoadedFromCache(true);
      } else {
        setLoadedFromCache(false);
      }
    } catch (e) {
      console.error('Failed to load cached users list', e);
      setLoadedFromCache(false);
    }
  }, []);

  const fetchUsers = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUsers({ limit, offset, userType: userTypeFilter === 'all' ? undefined : userTypeFilter });
      const fetched = res.data || [];
      const fetchedStr = JSON.stringify(fetched);
      const storedStr = typeof window !== 'undefined' ? localStorage.getItem('users_list') : null;

      const changed = storedStr !== fetchedStr;

      if (changed) {
        setUsers(fetched);
        setTotalCount(res.count || fetched.length || 0);
        try {
          localStorage.setItem('users_list', fetchedStr);
          localStorage.setItem('users_totalCount', String(res.count || fetched.length || 0));
        } catch (e) {
          console.warn('Failed to update users cache', e);
        }
      } else {
        if (users.length === 0) {
          setUsers(fetched);
          setTotalCount(res.count || fetched.length || 0);
        }
      }
    } catch (e) {
      console.error('Failed to fetch users', e);
    } finally {
      setLoading(false);
    }
  }, [limit, offset, userTypeFilter, users.length]);

  useEffect(() => {
    const shouldFetchOnMount = !loadedFromCache;
    const limitChanged = prevLimitRef.current !== limit;
    const offsetChanged = prevOffsetRef.current !== offset;

    if (shouldFetchOnMount) {
      fetchUsers();
    }

    if (limitChanged || offsetChanged) {
      fetchUsers();
      prevLimitRef.current = limit;
      prevOffsetRef.current = offset;
    }
  }, [loadedFromCache, fetchUsers, limit, offset]);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title={textData.users.noOfUsers}
          value={totalUsers}
          subtitle={textData.users.totalUsers}
          icon={Users}
        />
        <StatsCard
          title={textData.stats.approved}
          value={approvedUsers}
          subtitle="71.1% approval rate"
          variant="success"
        />
        <StatsCard
          title={textData.stats.pending}
          value={pendingUsers}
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

      {/* Users Management */}
      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{textData.users.title}</h1>
            <p className="text-muted-foreground">{textData.users.subtitle}</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={textData.users.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <CustomSelect
            options={userTypeOptions}
            value={userTypeFilter}
            onValueChange={setUserTypeFilter}
            placeholder="All"
            className="w-40"
          />
          <div className="ml-auto flex items-center gap-2">
            <label className="text-sm text-muted-foreground">Limit</label>
            <Input
              type="number"
              value={String(limit)}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value || 10));
                setLimit(v);
                localStorage.setItem('users_limit', String(v));
                setOffset(0);
                localStorage.setItem('users_offset', '0');
              }}
              disabled={loading}
              className="w-20"
            />
            <CustomButton
              size="sm"
              onClick={() => {
                const next = offset + limit;
                setOffset(next);
                localStorage.setItem('users_offset', String(next));
              }}
              disabled={loading || offset + limit >= totalCount}
            >
              Next
            </CustomButton>
            <CustomButton
              size="sm"
              onClick={() => {
                const prev = Math.max(0, offset - limit);
                setOffset(prev);
                localStorage.setItem('users_offset', String(prev));
              }}
              disabled={loading || offset === 0}
            >
              Prev
            </CustomButton>
            <CustomButton
              size="sm"
              variant="outline"
              onClick={() => fetchUsers()}
              disabled={loading}
              className="ml-2"
            >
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

        {/* Tabs */}
        <div className="flex gap-2">
          <CustomButton
            variant={activeTab === 'all' ? 'default' : 'outline'}
            onClick={() => setActiveTab('all')}
          >
            All Users
          </CustomButton>
          <CustomButton
            variant={activeTab === 'patients' ? 'default' : 'outline'}
            onClick={() => setActiveTab('patients')}
          >
            Patients
          </CustomButton>
        </div>

        {/* Users Table */}
        <div className="">
          {loading && users.length === 0 ? (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="animate-spin w-6 h-6 mr-2" />
              <span className="text-muted-foreground">Loading users…</span>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{textData.users.tableHeaders.name}</TableHead>
                  <TableHead>{textData.users.tableHeaders.lastVisit}</TableHead>
                  <TableHead>{textData.users.tableHeaders.status}</TableHead>
                  <TableHead className="text-center">{textData.users.tableHeaders.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={user.admin?.avatar || user.avatar || '/placeholder-avatar.svg'} alt={`${user.firstName || ''} ${user.lastName || ''}`} />
                          <AvatarFallback className="bg-primary/10 text-primary font-medium">
                            {`${(user.firstName || '').charAt(0)}${(user.lastName || '').charAt(0)}`}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{`${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : '-'}</TableCell>
                    <TableCell>{getStatusBadge(user.status)}</TableCell>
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
                              {textData.users.actions.edit}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Ban className="w-4 h-4 mr-2" />
                              {textData.users.actions.ban}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              {textData.users.actions.viewHistory}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              {textData.users.actions.delete}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
};

export default UsersPage;
