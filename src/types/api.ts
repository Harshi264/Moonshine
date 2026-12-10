export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Page<T, Extra = object> {
  items: T[];
  meta: PageMeta & Extra;
}

export interface PageQuery {
  page?: number;
  limit?: number;
}

export type ProductStatus = "active" | "out_of_stock" | "hidden";
export type CustomizationType = "text" | "select" | "color" | "textarea";

export interface CustomizationField {
  id: string;
  label: string;
  type: CustomizationType;
  options?: string[];
  required: boolean;
  helpText?: string;
  maxLength?: number;
}

export interface Variant {
  id: string;
  name: string;
  price: number;
  salePrice: number | null;
  stock: number;
  sku: string | null;
}

export interface CategoryRef {
  id: string;
  slug: string;
  name: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryId: string;
  categoryName: string;
  /** Every category the product belongs to; the primary one comes first. */
  categories: CategoryRef[];
  subcategory: string | null;
  description: string;
  price: number;
  salePrice: number | null;
  discountPercent: number;
  isSale: boolean;
  images: string[];
  stock: number;
  variants: Variant[];
  dimensions: string | null;
  weight: string | null;
  materials: string | null;
  fragranceInfo: string | null;
  colorOptions: string[];
  customizationFields: CustomizationField[];
  careInstructions: string | null;
  shippingInfo: string | null;
  tags: string[];
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  status: ProductStatus;
  rating: number | null;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProduct extends Product {
  manualSalePrice: number | null;
}

export interface RatingSummary {
  average: number | null;
  count: number;
  distribution: Record<string, number>;
}

export interface ProductDetail {
  product: Product;
  relatedProducts: Product[];
  ratingSummary: RatingSummary;
}

export type ProductSort = "relevance" | "newest" | "price-low" | "price-high" | "name-az" | "name-za" | "rating" | "popular";

export interface ProductQuery extends PageQuery {
  category?: string;
  search?: string;
  tag?: string;
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  sale?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: ProductSort;
}

export interface AdminProductQuery extends ProductQuery {
  status?: ProductStatus;
  lowStock?: boolean;
}

export interface VariantInput {
  id?: string;
  name: string;
  price: number;
  salePrice?: number | null;
  stock: number;
  sku?: string;
}

export interface ProductInput {
  name: string;
  slug?: string;
  /** Category ids; the first is the primary one. */
  categories: string[];
  subcategory?: string;
  description?: string;
  price: number;
  salePrice?: number | null;
  stock?: number;
  images?: string[];
  variants?: VariantInput[];
  dimensions?: string;
  weight?: string;
  materials?: string;
  fragranceInfo?: string;
  careInstructions?: string;
  shippingInfo?: string;
  colorOptions?: string[];
  customizationFields?: CustomizationField[];
  tags?: string[];
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  status?: ProductStatus;
}

export interface StockInput {
  stock?: number;
  variants?: { id: string; stock: number }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  sortOrder: number;
  isActive: boolean;
  productCount?: number;
}

export interface CategoryInput {
  name: string;
  slug?: string;
  description?: string | null;
  image?: string | null;
  sortOrder?: number;
  isActive?: boolean;
}

export interface StoreSettings {
  businessName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  currency: string;
  currencySymbol: string;
  address: string;
  freeShippingThreshold: number;
  defaultShippingFee: number;
  updatedAt: string;
}

export type StoreSettingsInput = Partial<
  Pick<
    StoreSettings,
    "businessName" | "tagline" | "email" | "phone" | "whatsapp" | "instagram" | "address" | "freeShippingThreshold" | "defaultShippingFee"
  >
>;

export interface CartItemInput {
  productId: string;
  variantId?: string;
  quantity: number;
  customization?: Record<string, string>;
}

export interface QuoteLine {
  productId: string;
  variantId: string | null;
  productName: string;
  variantName: string | null;
  image: string | null;
  unitPrice: number;
  listPrice: number;
  quantity: number;
  lineTotal: number;
  available: number;
  customization: Record<string, string>;
}

export interface QuoteIssue {
  productId: string;
  variantId?: string;
  code: string;
  message: string;
}

export interface Quote {
  lines: QuoteLine[];
  issues: QuoteIssue[];
  subtotal: number;
  couponDiscount: number;
  coupon: { code: string; title: string; percent: number } | null;
  couponError: string | null;
  shipping: number;
  total: number;
  freeShippingThreshold: number;
  amountToFreeShipping: number;
  currency: string;
}

export type OrderStatus = "New" | "Contacted" | "Confirmed" | "Preparing" | "Ready" | "Shipped" | "Delivered" | "Cancelled";
export type PaymentMethod = "RAZORPAY" | "PAY_LATER";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type PreferredContact = "Phone" | "WhatsApp" | "Email" | "Instagram";

export interface OrderItem {
  productId: string | null;
  variantId: string | null;
  productName: string;
  productImage: string | null;
  variantName: string | null;
  price: number;
  listPrice: number;
  quantity: number;
  lineTotal: number;
  customizationDetails: Record<string, string>;
}

export interface OrderEvent {
  status: OrderStatus;
  note: string | null;
  timestamp: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  instagramUsername: string | null;
  deliveryAddress: string;
  city: string;
  state: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  discountTotal: number;
  shippingFee: number;
  totalAmount: number;
  couponCode: string | null;
  customerNotes: string | null;
  giftMessage: string | null;
  preferredContact: PreferredContact;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  statusHistory: OrderEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  provider: string;
  providerOrderId: string;
  providerPaymentId: string | null;
  amount: number;
  status: PaymentStatus;
  simulated: boolean;
  createdAt: string;
}

export interface AdminOrder extends Order {
  customerId: string | null;
  internalNotes: string | null;
  stockReleased: boolean;
  expiresAt: string | null;
  payments: PaymentRecord[];
}

export interface AdminOrderDetail extends AdminOrder {
  allowedNextStatuses: OrderStatus[];
}

export interface CreateOrderInput {
  customerName: string;
  phone: string;
  email: string;
  instagramUsername?: string;
  deliveryAddress: string;
  city: string;
  state: string;
  pincode: string;
  items: CartItemInput[];
  couponCode?: string;
  paymentMethod: PaymentMethod;
  preferredContact?: PreferredContact;
  customerNotes?: string;
  giftMessage?: string;
}

export interface CheckoutPayment {
  provider: "razorpay";
  keyId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  simulated: boolean;
  expiresAt: string | null;
}

export interface CreateOrderResult {
  order: Order;
  payment: CheckoutPayment | null;
  message: string;
}

export interface VerifyPaymentInput {
  orderId: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface VerifyPaymentResult {
  verified: boolean;
  orderId: string;
  paymentId: string;
  alreadyProcessed: boolean;
  message: string;
}

export interface TrackedOrder {
  id: string;
  customerName: string;
  maskedPhone: string;
  maskedEmail: string;
  city: string;
  state: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  discountTotal: number;
  shippingFee: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  preferredContact: PreferredContact;
  statusHistory: OrderEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminOrderQuery extends PageQuery {
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  paymentMethod?: PaymentMethod;
  search?: string;
  from?: string;
  to?: string;
}

export interface OrderUpdateInput {
  status?: OrderStatus;
  statusNote?: string;
  internalNotes?: string;
  notifyCustomer?: boolean;
}

export type ReviewStatus = "pending" | "approved" | "rejected" | "hidden";

export interface Review {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  customerName: string;
  rating: number;
  comment: string;
  images: string[];
  verifiedPurchase: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface AdminReview extends Review {
  orderId: string | null;
  customerEmail: string | null;
  status: ReviewStatus;
}

export interface ReviewQuery extends PageQuery {
  productId?: string;
  featured?: boolean;
}

export interface AdminReviewQuery extends ReviewQuery {
  status?: ReviewStatus;
  search?: string;
}

export interface CreateReviewInput {
  productId: string;
  orderId?: string;
  contact?: string;
  customerName: string;
  customerEmail?: string;
  rating: number;
  comment: string;
  images?: string[];
}

export interface CreateReviewResult {
  review: Review;
  message: string;
}

export interface ReviewModerationInput {
  status?: ReviewStatus;
  isFeatured?: boolean;
  comment?: string;
}

export type MessageStatus = "unread" | "read" | "replied";

export interface ContactInput {
  name: string;
  phone: string;
  email: string;
  subject?: string;
  message: string;
  imageUrl?: string;
  company_website?: string;
}

export interface ContactAccepted {
  id: string | null;
  message: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  imageUrl: string | null;
  status: MessageStatus;
  replyNote: string | null;
  repliedAt: string | null;
  createdAt: string;
}

export interface MessageQuery extends PageQuery {
  status?: MessageStatus;
  subject?: string;
  search?: string;
}

export interface MessageUpdateInput {
  status?: MessageStatus;
  replyNote?: string;
}

export interface UploadedImage {
  url: string;
  bytes: number;
  contentType: string;
}

export interface Address {
  id: string;
  label: string | null;
  line: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface AddressInput {
  label?: string;
  line: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  createdAt: string;
  addresses?: Address[];
}

export interface AdminCustomer extends Customer {
  orderCount: number;
  totalSpent: number;
  lastOrderId: string | null;
  lastOrderAt: string | null;
}

export type OtpChannel = "email" | "phone";
export type AdminRole = "OWNER" | "MANAGER" | "STAFF";

export interface AuthTokens {
  tokenType: "Bearer";
  accessToken: string;
  accessTokenExpiresIn: number;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

export interface OtpRequested {
  message: string;
  expiresIn: number;
  devCode?: string;
}

export interface AdminProfile {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AdminLoginResult {
  tokens: AuthTokens;
  admin: AdminProfile;
}

export interface CustomerLoginResult {
  tokens: AuthTokens;
  customer: Customer;
  isNewCustomer: boolean;
}

export interface MeResult {
  type: "admin" | "customer";
  admin?: AdminProfile;
  customer?: Customer;
}

export type DiscountTarget = "all" | "category" | "product";

export interface Discount {
  id: string;
  title: string;
  discountPercent: number;
  targetType: DiscountTarget;
  targetId: string | null;
  code: string | null;
  kind: "automatic" | "coupon";
  state: "active" | "scheduled" | "expired" | "inactive" | "exhausted";
  startDate: string;
  endDate: string | null;
  isActive: boolean;
  minOrderAmount: number | null;
  maxRedemptions: number | null;
  redemptionCount: number;
  createdAt: string;
}

export interface DiscountInput {
  title: string;
  discountPercent: number;
  targetType: DiscountTarget;
  targetId?: string;
  code?: string;
  startDate?: string;
  endDate?: string | null;
  isActive?: boolean;
  minOrderAmount?: number | null;
  maxRedemptions?: number | null;
}

export interface DiscountMutation {
  discount: Discount;
  affectedProducts: number;
}

export interface AnalyticsOverview {
  metrics: {
    totalOrders: number;
    newOrders: number;
    pendingOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    paidOnlineOrders: number;
    totalRevenue: number;
    avgOrderValue: number;
    totalProducts: number;
    lowStockCount: number;
    outOfStockCount: number;
    productsOnSaleCount: number;
    totalReviews: number;
    pendingReviews: number;
    avgRating: number | null;
    unreadMessages: number;
    totalCustomers: number;
  };
  salesByCategory: { category: string; categoryName: string; units: number; revenue: number }[];
  dailySales: { date: string; orders: number; revenue: number }[];
  lowStockProducts: AdminProduct[];
  recentOrders: AdminOrder[];
}

export type EmailStatus = "QUEUED" | "SENT" | "SIMULATED" | "FAILED";

export interface EmailLog {
  id: string;
  template: string;
  to: string;
  subject: string;
  status: EmailStatus;
  error: string | null;
  relatedType: string | null;
  relatedId: string | null;
  attempts: number;
  sentAt: string | null;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AdminUserInput {
  email: string;
  name: string;
  password: string;
  role: AdminRole;
}

export interface AdminUserUpdate {
  name?: string;
  role?: AdminRole;
  isActive?: boolean;
  password?: string;
}
