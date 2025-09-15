export const validationMessages = {
  fr: {
    required: 'Ce champ est obligatoire',
    email: {
      invalid: 'Veuillez entrer un email valide',
      required: 'Email est obligatoire'
    },
    phone: {
      required: 'Numéro de téléphone est obligatoire',
      invalidFormat: 'Numéro doit avoir 10 chiffres et commencer par 05, 06, 07 ou 09',
      invalidFormatInternational: 'Numéro doit avoir 9 chiffres et commencer par 5, 6, 7 ou 9'
    },
    minLength: (min: number) => `Ce champ doit contenir au minimum ${min} caractères`,
    maxLength: (max: number) => `Ce champ ne doit pas dépasser ${max} caractères`,
    name: {
      required: 'Le nom est obligatoire',
      minLength: 'Le nom doit contenir au moins 3 caractères'
    },
    description: {
      required: 'La description est obligatoire',
      minLength: 'La description doit contenir au moins 5 caractères'
    },
    address: {
      required: 'L\'adresse est obligatoire',
      minLength: 'L\'adresse doit contenir au moins 5 caractères'
    },
    price: {
      required: 'Le prix est obligatoire',
      invalid: 'Le prix doit être un nombre valide'
    },
    delivery: {
      required: 'La livraison est obligatoire',
      time: {
        required: 'Le temps de livraison est obligatoire',
        invalid: 'Le temps de livraison doit être un nombre entier positif'
      }
    },
    wilaya: {
      required: 'La wilaya est obligatoire'
    },
    commune: {
      required: 'La commune est obligatoire'
    },
    enterprise: {
      name: {
        required: 'Le nom de l\'entreprise est obligatoire',
        minLength: 'Le nom de l\'entreprise doit contenir au moins 3 caractères'
      },
      description: {
        required: 'La description de l\'entreprise est obligatoire',
        minLength: 'La description doit contenir au moins 5 caractères'
      },
      mainActivity: {
        required: 'L\'activité principale est obligatoire'
      }
    },
    artisan: {
      name: {
        required: 'Le nom de l\'artisan est obligatoire',
        minLength: 'Le nom de l\'artisan doit contenir au moins 3 caractères'
      },
      mainActivity: {
        required: 'L\'activité principale est obligatoire'
      }
    },
    particular: {
      name: {
        required: 'Le nom est obligatoire',
        minLength: 'Le nom doit contenir au moins 3 caractères'
      },
      description: {
        required: 'La description est obligatoire',
        minLength: 'La description doit contenir au moins 5 caractères'
      }
    },
    deliveryCompany: {
      required: 'La société de livraison est obligatoire',
      accessToken: {
        required: 'Le token d\'accès est obligatoire',
        minLength: 'Le token d\'accès doit contenir au moins 5 caractères'
      },
      accessKey: {
        required: 'La clé d\'accès est obligatoire',
        minLength: 'La clé d\'accès doit contenir au moins 4 caractères'
      },
      username: {
        required: 'Le nom d\'utilisateur est obligatoire',
        minLength: 'Le nom d\'utilisateur doit contenir au moins 3 caractères'
      },
      password: {
        required: 'Le mot de passe est obligatoire'
      }
    }
  },
  en: {
    required: 'This field is required',
    email: {
      invalid: 'Please enter a valid email',
      required: 'Email is required'
    },
    phone: {
      required: 'Phone number is required',
      invalidFormat: 'Number must have 10 digits and start with 05, 06, 07 or 09',
      invalidFormatInternational: 'Number must have 9 digits and start with 5, 6, 7 or 9'
    },
    minLength: (min: number) => `This field must contain at least ${min} characters`,
    maxLength: (max: number) => `This field must not exceed ${max} characters`,
    name: {
      required: 'Name is required',
      minLength: 'Name must contain at least 3 characters'
    },
    description: {
      required: 'Description is required',
      minLength: 'Description must contain at least 5 characters'
    },
    address: {
      required: 'Address is required',
      minLength: 'Address must contain at least 5 characters'
    },
    price: {
      required: 'Price is required',
      invalid: 'Price must be a valid number'
    },
    delivery: {
      required: 'Delivery is required',
      time: {
        required: 'Delivery time is required',
        invalid: 'Delivery time must be a positive integer'
      }
    },
    wilaya: {
      required: 'Wilaya is required'
    },
    commune: {
      required: 'Commune is required'
    },
    enterprise: {
      name: {
        required: 'Enterprise name is required',
        minLength: 'Enterprise name must contain at least 3 characters'
      },
      description: {
        required: 'Enterprise description is required',
        minLength: 'Description must contain at least 5 characters'
      },
      mainActivity: {
        required: 'Main activity is required'
      }
    },
    artisan: {
      name: {
        required: 'Artisan name is required',
        minLength: 'Artisan name must contain at least 3 characters'
      },
      mainActivity: {
        required: 'Main activity is required'
      }
    },
    particular: {
      name: {
        required: 'Name is required',
        minLength: 'Name must contain at least 3 characters'
      },
      description: {
        required: 'Description is required',
        minLength: 'Description must contain at least 5 characters'
      }
    },
    deliveryCompany: {
      required: 'Delivery company is required',
      accessToken: {
        required: 'Access token is required',
        minLength: 'Access token must contain at least 5 characters'
      },
      accessKey: {
        required: 'Access key is required',
        minLength: 'Access key must contain at least 4 characters'
      },
      username: {
        required: 'Username is required',
        minLength: 'Username must contain at least 3 characters'
      },
      password: {
        required: 'Password is required'
      }
    }
  },
  ar: {
    required: 'هذا الحقل إلزامي',
    email: {
      invalid: 'الرجاء إدخال بريد إلكتروني صالح',
      required: 'البريد الإلكتروني إلزامي'
    },
    phone: {
      required: 'رقم الهاتف إلزامي',
      invalidFormat: 'يجب أن يتكون الرقم من 10 أرقام ويبدأ بـ 05 أو 06 أو 07 أو 09',
      invalidFormatInternational: 'يجب أن يتكون الرقم من 9 أرقام ويبدأ بـ 5 أو 6 أو 7 أو 9'
    },
    minLength: (min: number) => `يجب أن يحتوي هذا الحقل على ${min} أحرف على الأقل`,
    maxLength: (max: number) => `يجب ألا يتجاوز هذا الحقل ${max} أحرف`,
    name: {
      required: 'الاسم إلزامي',
      minLength: 'يجب أن يحتوي الاسم على 3 أحرف على الأقل'
    },
    description: {
      required: 'الوصف إلزامي',
      minLength: 'يجب أن يحتوي الوصف على 5 أحرف على الأقل'
    },
    address: {
      required: 'العنوان إلزامي',
      minLength: 'يجب أن يحتوي العنوان على 5 أحرف على الأقل'
    },
    price: {
      required: 'السعر إلزامي',
      invalid: 'يجب أن يكون السعر رقماً صالحاً'
    },
    delivery: {
      required: 'التوصيل إلزامي',
      time: {
        required: 'وقت التوصيل إلزامي',
        invalid: 'يجب أن يكون وقت التوصيل رقماً صحيحاً موجباً'
      }
    },
    wilaya: {
      required: 'الولاية إلزامية'
    },
    commune: {
      required: 'البلدية إلزامية'
    },
    enterprise: {
      name: {
        required: 'اسم المؤسسة إلزامي',
        minLength: 'يجب أن يحتوي اسم المؤسسة على 3 أحرف على الأقل'
      },
      description: {
        required: 'وصف المؤسسة إلزامي',
        minLength: 'يجب أن يحتوي الوصف على 5 أحرف على الأقل'
      },
      mainActivity: {
        required: 'النشاط الرئيسي إلزامي'
      }
    },
    artisan: {
      name: {
        required: 'اسم الحرفي إلزامي',
        minLength: 'يجب أن يحتوي اسم الحرفي على 3 أحرف على الأقل'
      },
      mainActivity: {
        required: 'النشاط الرئيسي إلزامي'
      }
    },
    particular: {
      name: {
        required: 'الاسم إلزامي',
        minLength: 'يجب أن يحتوي الاسم على 3 أحرف على الأقل'
      },
      description: {
        required: 'الوصف إلزامي',
        minLength: 'يجب أن يحتوي الوصف على 5 أحرف على الأقل'
      }
    },
    deliveryCompany: {
      required: 'شركة التوصيل إلزامية',
      accessToken: {
        required: 'رمز الوصول إلزامي',
        minLength: 'يجب أن يحتوي رمز الوصول على 5 أحرف على الأقل'
      },
      accessKey: {
        required: 'مفتاح الوصول إلزامي',
        minLength: 'يجب أن يحتوي مفتاح الوصول على 4 أحرف على الأقل'
      },
      username: {
        required: 'اسم المستخدم إلزامي',
        minLength: 'يجب أن يحتوي اسم المستخدم على 3 أحرف على الأقل'
      },
      password: {
        required: 'كلمة المرور إلزامية'
      }
    }
  }
} 