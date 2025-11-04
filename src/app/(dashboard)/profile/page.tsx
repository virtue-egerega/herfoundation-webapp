"use client";

import React, { useState } from 'react';
import { textData } from '@/data/text';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';
import CustomButton from '@/components/ui/custom-button';

const ProfilePage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: 'Patrica',
    lastName: 'Jones',
    username: 'Patjones',
    email: 'patricajones',
    newPassword: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveUpdate = () => {
    // Handle save update logic here
    console.log('Saving profile update:', formData);
  };

  return (
    <div className="p-6">
      <div className="space-y-4 border rounded-lg p-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{textData.profile.title}</h1>
        </div>

        <div className="max-w-2xl flex flex-col gap-8">
          {/* Name Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">{textData.profile.name}</h2>

            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2 flex gap-4 items-center">
                <Label htmlFor="firstName" className='w-40'>{textData.profile.firstName}</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder={textData.profile.placeholders.firstName}
                />
              </div>
  
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2 flex gap-4 items-center">
                <Label htmlFor="lastName" className='w-40'>{textData.profile.lastName}</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder={textData.profile.placeholders.lastName}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2 flex gap-4 items-center">
                <Label htmlFor="username" className='w-40'>{textData.profile.username}</Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  placeholder={textData.profile.placeholders.username}
                />
              </div>
            </div>
          </div>
          

          {/* Contact Info Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">{textData.profile.contactInfo}</h2>

            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2 flex gap-4 items-center">
                <Label htmlFor="email" className='w-40'>{textData.profile.email}</Label>
                <Input
                  id="email"
                  value={formData.email}
                  type='email'
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder={textData.profile.placeholders.email}
                />
              </div>
            </div>
          </div>

          {/* Password Management Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">{textData.profile.passwordManagement}</h2>

            <div className="space-y-4">
              <div className="space-y-2 flex gap-4 items-center">
                <Label htmlFor="newPassword" className='w-40'>{textData.profile.changePassword}</Label>
                <div className="relative w-full">
                  <Input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    placeholder="New Password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2 flex gap-4 items-center">
                <Label htmlFor="confirmPassword" className='w-40'>{textData.profile.confirmPassword}</Label>
                <div className="relative w-full">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    placeholder="Enter New Password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <CustomButton
              onClick={handleSaveUpdate}
              className="bg-primary hover:bg-primary/90"
            >
              {textData.profile.saveUpdate}
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
