import Button from '@material-ui/core/Button';
import UserFormDialog from './UserFormDialog';
import { ContentBox, H2, H3, P } from '../Typography';
import Link from '../Link';
import LogInFormDialog from './LogInFormDialog';
import ForgotUserDialog from './ForgotUserDialog';
import { DISABLE_SIGN_UP, NO_SIGN_UP_NOTE } from '../../src/flags';

export default function UserNew() {
    return (
        <>
            <H2>Welcome!</H2>
            <H3>New Users:</H3>
            {DISABLE_SIGN_UP && <P>{NO_SIGN_UP_NOTE}</P>}
            <ContentBox>
                {!DISABLE_SIGN_UP && (
                    <>
                        <UserFormDialog newUser />
                        {' or '}
                    </>
                )}
                <Link
                    component={Button}
                    variant="outlined"
                    size="small"
                    href="/location"
                    as="/location?id=0"
                >
                    Try a Live Demo
                </Link>
            </ContentBox>
            <H3>Existing Users:</H3>
            <ContentBox>
                <LogInFormDialog />
            </ContentBox>
            <H3>Forgot Username or Password?</H3>
            <ContentBox>
                <ForgotUserDialog />
            </ContentBox>
        </>
    );
}
