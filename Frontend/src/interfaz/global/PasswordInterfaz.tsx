export interface PasswordInterfaz{
    id: any;
    value: any;
    name: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: any;
    autoComplete?: any;
    placeholder?: any;
    showStrength?: any;
}