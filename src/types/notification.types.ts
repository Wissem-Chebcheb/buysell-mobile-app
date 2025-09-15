export type NotificationData = {
  notification_id: string
  order_id?: string | null
  order_status?:
    | 'rejected'
    | 'canceled'
    | 'accepted'
    | 'pending'
    | 'send'
    | 'delivered'
    | 'reviewed'
    | 'completed'
    | null
  notification_content: string
  notification_created_at: string
  notification_receiver_type: 'client' | 'seller'
  notification_seen_at: string | null
  notification_target_id: string
  notification_target_type: 'order' | 'offer' | 'other'
  notification_title: string
  notification_type: 'order-rejected' | 'order-accepted' | 'order-updated' | 'other'
  notification_updated_at: string | null
  user_id?: string | null
}
