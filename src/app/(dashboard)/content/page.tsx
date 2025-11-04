"use client";

import React, { useState } from 'react';
import { textData } from '@/data/text';
import StatsCard from '@/components/ui/stats-card';
import CustomSelect from '@/components/ui/custom-select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  FileText,
  Clock,
  Search,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Mock data for content
const mockContent = [
  {
    id: 1,
    title: "Educational Resources (Maternal wellness)",
    category: "Educational Resources",
    date: "Mar 8th, 2:30pm",
    status: "published",
    type: "blog"
  },
  {
    id: 2,
    title: "Wellness Advice (Importance of staying Hydrated)",
    category: "Wellness Advice",
    date: "May 18th, 2:30pm",
    status: "published",
    type: "blog"
  },
  {
    id: 3,
    title: "Wellness Advice: (Nutritious food recommendation)",
    category: "Wellness Advice",
    date: "June 18th, 2:30pm",
    status: "published",
    type: "blog"
  },
  {
    id: 4,
    title: "period and Menstruation (Best hygiene during periods)",
    category: "period and Menstruation",
    date: "June 18th, 6:30pm",
    status: "published",
    type: "blog"
  },
  {
    id: 5,
    title: "Educational Resources (Maternal wellness)",
    category: "Educational Resources",
    date: "Mar 8th, 2:30pm",
    status: "draft",
    type: "blog"
  }
];

const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'content', label: textData.content.content },
  { value: 'tag', label: textData.content.tag }
];

const postTypeOptions = [
  { value: 'all', label: 'All' },
  { value: 'blog', label: textData.content.blogPost },
  { value: 'video', label: textData.content.video }
];

const ContentPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [activeTab, setActiveTab] = useState('all');

  const filteredContent = mockContent.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         content.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' ||
                      (activeTab === 'published' && content.status === 'published') ||
                      (activeTab === 'draft' && content.status === 'draft');
    return matchesSearch && matchesTab;
  });

  const publishedCount = mockContent.filter(c => c.status === 'published').length;
  const draftCount = mockContent.filter(c => c.status === 'draft').length;

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="No of Users"
          value="12K"
          subtitle="Total Users"
          icon={Users}
        />
        <StatsCard
          title={textData.content.publishedPost}
          value="35"
          subtitle="71.1% approval rate"
          variant="success"
        />
        <StatsCard
          title={textData.content.pending}
          value="14"
          subtitle={textData.content.drafts}
          variant="warning"
          icon={Clock}
        />
        <StatsCard
          title={textData.content.topCategories}
          value="3"
          subtitle={textData.content.content}
          icon={FileText}
        />
      </div>

      {/* Content Management */}
      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{textData.content.title}</h1>
            <p className="text-muted-foreground">{textData.content.subtitle}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <CustomButton className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                {textData.content.newPost}
              </CustomButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <FileText className="w-4 h-4 mr-2" />
                {textData.content.blogPost}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FileText className="w-4 h-4 mr-2" />
                {textData.content.video}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={textData.content.searchPlaceholder}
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

        {/* Posts Section */}
        <div className="space-y-4 border rounded-lg">
         <div className=''>
          <div className='p-4 border-b'>
           <h2 className="text-lg font-semibold">{textData.content.posts}</h2>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 p-4">
            <CustomButton
              variant="ghost"
              onClick={() => setActiveTab('all')}
            >
              {textData.content.all} ({mockContent.length})
            </CustomButton>
            <CustomButton
              variant="ghost"
              onClick={() => setActiveTab('published')}
            >
              {textData.content.published} ({publishedCount})
            </CustomButton>
            <CustomButton
              variant="ghost"
              onClick={() => setActiveTab('draft')}
            >
              {textData.content.draft} ({draftCount})
            </CustomButton>
          </div>
         </div>

          {/* Content List */}
          <div className="space-y-3">
            {filteredContent.map((content) => (
              <div key={content.id} className="bg-card border p-4 bg-secondary">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-muted-foreground">{content.date}</span>
                      {content.status === 'draft' && (
                        <Badge variant="outline" className="text-xs">Draft</Badge>
                      )}
                    </div>
                    <div className="flex">
                    <CustomButton variant="ghost" size="sm">
                      {textData.content.actions.edit}
                    </CustomButton>
                    <CustomButton variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      
                      {textData.content.actions.remove}
                    </CustomButton>
                  </div>
                    
                  </div>
                  <p className="text-primary font-medium">
                      Category: <span className="text-blue-600">{content.title}</span>
                    </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPage;
