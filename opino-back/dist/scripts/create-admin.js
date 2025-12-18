"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt = __importStar(require("bcrypt"));
require("dotenv/config");
const { Pool } = require('pg');
async function createAdmin() {
    const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
    });
    try {
        console.log('🌱 Creating admin user...');
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const result = await pool.query(`
      INSERT INTO "Admin" (id, email, password, "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, NOW(), NOW())
      ON CONFLICT (email) DO NOTHING
      RETURNING email
    `, ['admin@opino.com', hashedPassword]);
        if (result.rowCount > 0) {
            console.log('✅ Admin créé avec succès !');
            console.log('📧 Email: admin@opino.com');
            console.log('🔑 Mot de passe: admin123');
            console.log('⚠️  Pensez à changer ce mot de passe en production !');
        }
        else {
            console.log('ℹ️  Admin existe déjà');
        }
    }
    catch (error) {
        console.error('❌ Erreur:', error);
    }
    finally {
        await pool.end();
    }
}
createAdmin();
//# sourceMappingURL=create-admin.js.map