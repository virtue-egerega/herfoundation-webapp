"use client";

import React, { useState } from 'react';
import { textData } from '@/data/text';
import CustomSelect from '@/components/ui/custom-select';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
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
  Search,
  Plus,
  X,
  ChevronDown,
  Check
} from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';

// Mock data for users with roles
const mockUsersWithRoles = [
  {
    id: 1,
    name: "Amarachi David",
    email: "amarachidavid@email.com",
    role: "Administrator",
    avatar: "/placeholder-avatar.svg"
  },
  {
    id: 2,
    name: "Paul Silas",
    email: "paulsilas@gmail.com",
    role: "Moderator",
    avatar: "/placeholder-avatar.svg"
  },
  {
    id: 3,
    name: "Christiana Gilbert",
    email: "christianagilbert@gmail.com",
    role: "Editor",
    avatar: "/placeholder-avatar.svg"
  },
  {
    id: 4,
    name: "Amos Yoli",
    email: "amosyoli@email.com",
    role: "Administrator",
    avatar: "/placeholder-avatar.svg"
  }
];

const roleOptions = [
  { value: 'administrator', label: textData.roleAccess.administrator },
  { value: 'moderator', label: textData.roleAccess.moderator },
  { value: 'editor', label: textData.roleAccess.editor },
  { value: 'contributor', label: textData.roleAccess.contributor }
];

const bulkActionOptions = [
  { value: 'change-role', label: 'Change Role' },
  { value: 'remove', label: 'Remove Users' }
];

const RoleAccessPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [bulkAction, setBulkAction] = useState('');
  const [changeRoleTo, setChangeRoleTo] = useState('');

  const filteredUsers = mockUsersWithRoles.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleUserSelect = (userId: number, checked: boolean) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId]);
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(filteredUsers.map(user => user.id));
    } else {
      setSelectedUsers([]);
    }
  };

  const getRoleCount = (role: string) => {
    return mockUsersWithRoles.filter(user => user.role.toLowerCase() === role.toLowerCase()).length;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4 border rounded-lg p-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{textData.roleAccess.title}</h1>
        </div>
        <CustomButton className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          {textData.roleAccess.addUser}
        </CustomButton>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={textData.roleAccess.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            />
        </div>
      </div>

      {/* Role Filter Tabs */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-blue-600 cursor-pointer">
          {textData.roleAccess.all}(4)
        </span>
        <span className="text-muted-foreground">|</span>
        <span className="text-muted-foreground cursor-pointer">
          {textData.roleAccess.administrator}({getRoleCount('Administrator')})
        </span>
        <span className="text-muted-foreground">|</span>
        <span className="text-muted-foreground cursor-pointer">
          {textData.roleAccess.moderator}({getRoleCount('Moderator')})
        </span>
        <span className="text-muted-foreground cursor-pointer">
          ({getRoleCount('Editor')})
        </span>
      </div>

      {/* Bulk Actions */}
      <div className="flex items-center gap-4">
        <CustomSelect
          options={bulkActionOptions}
          value={bulkAction}
          onValueChange={setBulkAction}
          placeholder={textData.roleAccess.bulkActions}
          className="w-40"
        />
        <CustomButton variant="outline" size="sm">
          {textData.roleAccess.apply}
        </CustomButton>
        <CustomSelect
          options={roleOptions}
          value={changeRoleTo}
          onValueChange={setChangeRoleTo}
          placeholder={textData.roleAccess.changeRoleTo}
          className="w-40"
        />
        <CustomButton variant="outline" size="sm">
          {textData.roleAccess.change}
        </CustomButton>
      </div>

      {/* Users Table */}
      <div className="">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>{textData.roleAccess.tableHeaders.name}</TableHead>
              <TableHead>{textData.roleAccess.tableHeaders.role}</TableHead>
              <TableHead className="text-center">{textData.roleAccess.tableHeaders.actions}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={(checked) => handleUserSelect(user.id, checked as boolean)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <CustomButton variant="outline" size="sm" className='border-foreground hover:text-foreground text-foreground hover:text-foreground'>
                          {textData.roleAccess.actions.changeRoleTo}
                          <ChevronDown className="w-4 h-4 ml-1" />
                        </CustomButton>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {roleOptions.map((role) => (
                          <DropdownMenuItem key={role.value}>
                            {user.role.toLowerCase() === role.value && (
                              <Check className="w-4 h-4 mr-2" />
                            )}
                            {role.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <CustomButton variant="ghost" size="sm" className="hover:text-destructive">
                      <X className="w-4 h-4 mr-1" />
                      {textData.roleAccess.actions.removeUser}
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

export default RoleAccessPage;
