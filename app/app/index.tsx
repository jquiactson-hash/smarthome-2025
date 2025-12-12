import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Modal,
  Switch as RNSwitch,
  SafeAreaView,
} from "react-native";
import {
  Lightbulb,
  Refrigerator,
  Bell,
  Wifi,
  WifiOff,
  Home,
  Video,
  RefreshCw,
  X,
  type LucideIcon,
} from "lucide-react-native";

// TopNav Component
interface TopNavProps {
  isConnected: boolean;
  onNotificationClick: () => void;
  notificationCount?: number;
}

function TopNav({
  isConnected,
  onNotificationClick,
  notificationCount = 0,
}: TopNavProps) {
  return (
    <View className="bg-white border-b border-gray-100">
      <View className="px-4 py-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 bg-blue-500 rounded-xl items-center justify-center">
              <Text className="text-xl">🏠</Text>
            </View>
            <Text className="text-gray-900 text-lg font-medium">
              Smart Home Controller
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            {/* Wi-Fi Indicator */}
            <View
              className={`p-2 rounded-lg ${
                isConnected ? "bg-green-50" : "bg-red-50"
              }`}
            >
              {isConnected ? (
                <Wifi size={20} color="#16a34a" />
              ) : (
                <WifiOff size={20} color="#dc2626" />
              )}
            </View>

            {/* Notification Bell */}
            <Pressable
              onPress={onNotificationClick}
              className="relative p-2 rounded-lg active:bg-gray-100"
            >
              <Bell size={20} color="#374151" />
              {notificationCount > 0 && (
                <View className="absolute -top-0.5 -right-0.5 w-4 h-4 items-center justify-center bg-red-500 rounded-full">
                  <Text className="text-white text-[10px] font-medium">
                    {notificationCount}
                  </Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

// DeviceCard Component
interface DeviceCardProps {
  icon: LucideIcon;
  name: string;
  enabled: boolean;
  onToggle: () => void;
}

function DeviceCard({ icon: Icon, name, enabled, onToggle }: DeviceCardProps) {
  return (
    <View className="bg-gray-50 p-4 rounded-2xl flex-row items-center justify-between mb-3">
      <View className="flex-row items-center gap-4">
        <View
          className={`p-3 rounded-xl ${
            enabled ? "bg-blue-100" : "bg-gray-200"
          }`}
        >
          <Icon size={24} color={enabled ? "#2563eb" : "#6b7280"} />
        </View>
        <View>
          <Text className="text-gray-900 text-base font-medium">{name}</Text>
          <Text
            className={`text-sm ${
              enabled ? "text-blue-600" : "text-gray-500"
            }`}
          >
            {enabled ? "ON" : "OFF"}
          </Text>
        </View>
      </View>

      <RNSwitch
        value={enabled}
        onValueChange={onToggle}
        trackColor={{ false: "#cbd5e1", true: "#3b82f6" }}
        thumbColor="#ffffff"
        ios_backgroundColor="#cbd5e1"
      />
    </View>
  );
}

// DeviceSection Component
interface Device {
  id: number;
  name: string;
  icon: LucideIcon;
  enabled: boolean;
}

interface DeviceSectionProps {
  title: string;
  devices: Device[];
  onToggle: (id: number) => void;
}

function DeviceSection({ title, devices, onToggle }: DeviceSectionProps) {
  return (
    <View className="mb-6">
      <Text className="mb-4 text-gray-900 text-xl font-medium">{title}</Text>
      <View>
        {devices.map((device) => (
          <DeviceCard
            key={device.id}
            icon={device.icon}
            name={device.name}
            enabled={device.enabled}
            onToggle={() => onToggle(device.id)}
          />
        ))}
      </View>
    </View>
  );
}

// CameraFeed Component
function CameraFeed() {
  const [isLive] = useState(true);
  const currentTime = new Date().toLocaleTimeString();

  return (
    <View className="mb-6">
      <Text className="mb-4 text-gray-900 text-xl font-medium">
        Live Camera Feed
      </Text>
      <View className="relative bg-gray-900 rounded-2xl overflow-hidden h-52">
        {/* Mock Camera Feed */}
        <View className="absolute inset-0 bg-gray-800 items-center justify-center">
          <Video size={64} color="#4b5563" />
        </View>

        {/* Live Indicator */}
        <View className="absolute top-3 left-3 flex-row items-center gap-2 bg-black/70 px-3 py-1.5 rounded-full">
          <View
            className={`w-2 h-2 rounded-full ${
              isLive ? "bg-red-500" : "bg-gray-400"
            }`}
          />
          <Text className="text-white text-xs uppercase font-medium tracking-wide">
            {isLive ? "Live" : "Offline"}
          </Text>
        </View>

        {/* Refresh Button */}
        <Pressable className="absolute top-3 right-3 p-2.5 bg-black/70 rounded-xl active:bg-black/90">
          <RefreshCw size={16} color="#ffffff" />
        </Pressable>

        {/* Camera Info */}
        <View className="absolute bottom-3 left-3 right-3">
          <View className="bg-black/70 px-3 py-2 rounded-xl">
            <View className="flex-row justify-between items-center">
              <Text className="text-white text-xs">ESP32-CAM</Text>
              <Text className="text-white text-xs">{currentTime}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

// MobileFooter Component
interface MobileFooterProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

function MobileFooter({ activeTab, onTabChange }: MobileFooterProps) {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "camera", label: "Camera", icon: Video },
    { id: "notifications", label: "Alerts", icon: Bell },
  ];

  return (
    <View className="bg-white border-t border-gray-100 pb-2">
      <View className="flex-row gap-2 p-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <Pressable
              key={tab.id}
              onPress={() => onTabChange(tab.id)}
              className={`flex-1 items-center gap-1.5 py-3 px-2 rounded-xl ${
                isActive ? "bg-blue-50" : ""
              }`}
            >
              <Icon
                size={24}
                color={isActive ? "#2563eb" : "#6b7280"}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <Text
                className={`text-xs font-medium ${
                  isActive ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// NotificationPanel Component
interface Notification {
  id: number;
  message: string;
  icon: string;
  timestamp: string;
  type: "warning" | "critical" | "info";
}

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
  notifications: Notification[];
}

function NotificationPanel({
  open,
  onClose,
  notifications,
}: NotificationPanelProps) {
  const getNotificationStyle = (type: string) => {
    switch (type) {
      case "critical":
        return "bg-red-50 border-red-200";
      case "warning":
        return "bg-orange-50 border-orange-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <Modal
      visible={open}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50">
        <Pressable className="flex-1" onPress={onClose} />
        <View className="bg-white rounded-t-3xl h-[80%]">
          <View className="flex-row items-center justify-between border-b border-gray-100 p-4">
            <Text className="text-gray-900 text-lg font-semibold">
              Notifications
            </Text>
            <Pressable
              onPress={onClose}
              className="p-2 rounded-lg active:bg-gray-100"
            >
              <X size={20} color="#6b7280" />
            </Pressable>
          </View>
          <ScrollView className="flex-1 px-4 py-6">
            {notifications.length === 0 ? (
              <View className="items-center py-12">
                <Text className="text-gray-500">No notifications</Text>
              </View>
            ) : (
              <View className="gap-3">
                {notifications.map((notification) => (
                  <View
                    key={notification.id}
                    className={`p-4 rounded-2xl border ${getNotificationStyle(
                      notification.type
                    )}`}
                  >
                    <View className="flex-row items-start gap-3">
                      <Text className="text-2xl">{notification.icon}</Text>
                      <View className="flex-1">
                        <Text className="text-gray-900 font-medium">
                          {notification.message}
                        </Text>
                        <Text className="text-sm text-gray-500 mt-1">
                          {notification.timestamp}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// Main App Component
export default function Index() {
  const [isConnected] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const [lights, setLights] = useState([
    { id: 1, name: "Living Room", icon: Lightbulb, enabled: true },
    { id: 2, name: "Front Door", icon: Lightbulb, enabled: false },
    { id: 3, name: "Back Door", icon: Lightbulb, enabled: false },
    { id: 4, name: "Bathroom", icon: Lightbulb, enabled: true },
    { id: 5, name: "Kitchen", icon: Lightbulb, enabled: false },
  ]);

  const [appliances, setAppliances] = useState([
    { id: 6, name: "Refrigerator", icon: Refrigerator, enabled: true },
  ]);

  const [notifications] = useState<Notification[]>([
    {
      id: 1,
      message: "Fire Detected!",
      icon: "🔥",
      timestamp: "Just now",
      type: "critical",
    },
    {
      id: 2,
      message: "Motion Detected",
      icon: "🚶",
      timestamp: "5 mins ago",
      type: "warning",
    },
    {
      id: 3,
      message: "Wi-Fi Disconnected",
      icon: "📶",
      timestamp: "10 mins ago",
      type: "info",
    },
  ]);

  const toggleLight = (id: number) => {
    setLights(
      lights.map((light) =>
        light.id === id ? { ...light, enabled: !light.enabled } : light
      )
    );
  };

  const toggleAppliance = (id: number) => {
    setAppliances(
      appliances.map((appliance) =>
        appliance.id === id
          ? { ...appliance, enabled: !appliance.enabled }
          : appliance
      )
    );
  };

  const renderContent = () => {
    if (activeTab === "camera") {
      return (
        <View className="px-4 py-4">
          <CameraFeed />
        </View>
      );
    }

    if (activeTab === "notifications") {
      return (
        <View className="px-4 py-4">
          {notifications.map((notification) => (
            <View
              key={notification.id}
              className={`p-4 rounded-2xl border mb-3 ${
                notification.type === "critical"
                  ? "bg-red-50 border-red-200"
                  : notification.type === "warning"
                  ? "bg-orange-50 border-orange-200"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <View className="flex-row items-start gap-3">
                <Text className="text-2xl">{notification.icon}</Text>
                <View className="flex-1">
                  <Text className="text-gray-900 font-medium">
                    {notification.message}
                  </Text>
                  <Text className="text-sm text-gray-500 mt-1">
                    {notification.timestamp}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      );
    }

    return (
      <View className="px-4 py-4">
        {/* Lights Section */}
        <DeviceSection
          title="Lights"
          devices={lights}
          onToggle={toggleLight}
        />

        {/* Appliances Section */}
        <DeviceSection
          title="Appliances"
          devices={appliances}
          onToggle={toggleAppliance}
        />

        {/* Camera Feed */}
        <CameraFeed />
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        <TopNav
          isConnected={isConnected}
          onNotificationClick={() => setShowNotifications(true)}
          notificationCount={
            notifications.filter(
              (n) => n.type === "critical" || n.type === "warning"
            ).length
          }
        />

        <ScrollView className="flex-1">{renderContent()}</ScrollView>

        <MobileFooter activeTab={activeTab} onTabChange={setActiveTab} />

        <NotificationPanel
          open={showNotifications}
          onClose={() => setShowNotifications(false)}
          notifications={notifications}
        />
      </View>
    </SafeAreaView>
  );
}
