<template>
    <Teleport to="body">
        <div class="modal-backdrop" @click.self="$emit('cancel')">
            <div class="modal-window">

                <div class="modal-header">
                    <h3>{{ title }}</h3>
                    <button class="close-btn" @click="$emit('cancel')">✕</button>
                </div>

                <div class="modal-body">
                    <slot></slot>
                </div>

                <div class="modal-footer">
                    <button class="btn cancel-btn" @click="$emit('cancel')">{{ t('cancelModal') }}</button>
                    <button class="btn confirm-btn" @click="$emit('confirm')">{{ t('confirmModal') }}</button>
                </div>

            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { useLang } from '@/composables/uselang';

const { t } = useLang();
defineProps({
    title: {
        type: String,
        default: 'Підтвердження'
    },
    confirmText: {
        type: String,
        default: 'Підтвердити'
    }
});

defineEmits(['cancel', 'confirm']);
</script>

<style lang="scss" scoped>
.modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    backdrop-filter: blur(3px);
}

.modal-window {
    background: #fff;
    border-radius: 12px;
    width: 90%;
    max-width: 400px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    animation: slideUp 0.3s ease-out;

    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 20px;
        border-bottom: 1px solid #eee;

        h3 {
            margin: 0;
            font-size: 18px;
            color: #333;
        }

        .close-btn {
            background: none;
            border: none;
            font-size: 18px;
            cursor: pointer;
            color: #999;
            transition: color 0.2s;

            &:hover {
                color: #333;
            }
        }
    }

    .modal-body {
        padding: 20px;
        font-size: 16px;
        color: #555;
        line-height: 1.5;
    }

    .modal-footer {
        padding: 16px 20px;
        border-top: 1px solid #eee;
        display: flex;
        justify-content: flex-end;
        gap: 12px;

        .btn {
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 14px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.2s;
            border: none;
        }

        .cancel-btn {
            background: #f0f0f0;
            color: #333;

            &:hover {
                background: #e4e4e4;
            }
        }

        .confirm-btn {
            background: #ff4d4f;
            color: white;

            &:hover {
                background: #ff7875;
            }
        }
    }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>